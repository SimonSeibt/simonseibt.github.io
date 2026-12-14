function narrationText(element) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement.closest(".ai-article-citation, .ai-article-image-credit") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    },
  });
  let raw = "";
  const nodes = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.length) continue;
    nodes.push({ node, start: raw.length, end: raw.length + node.length });
    raw += node.data;
  }
  return { raw, nodes, text: raw.replace(/\s+/gu, " ").trim() };
}

export function narrationBlocks(article) {
  const elements = article.querySelectorAll(
    ":scope > p:not(.ai-article-deck), :scope > h2:not(#ai-engineering-references), :scope > h3, :scope > ul > li"
  );
  return Array.from(elements, narrationText).filter((block) => block.text);
}

function wordRanges(block) {
  const words = block.raw.matchAll(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*(?:[-‐‑'’][\p{L}\p{N}][\p{L}\p{N}\p{M}]*)*/gu);
  return Array.from(words, (match) => {
    const start = match.index;
    const end = start + match[0].length;
    const first = block.nodes.find((part) => part.end > start);
    const last = block.nodes.find((part) => part.end >= end);
    const range = document.createRange();
    range.setStart(first.node, start - first.start);
    range.setEnd(last.node, end - last.start);
    return range;
  });
}

async function loadCues(audio, article) {
  const response = await fetch(audio.dataset.timestamps);
  if (!response.ok) throw new Error("Could not load word timings.");
  const data = await response.json();
  const blocks = narrationBlocks(article);
  if (data.version !== 1 || data.blocks.length !== blocks.length) throw new Error("Word timings do not match the article.");

  return data.blocks.flatMap(({ text, words }, index) => {
    const block = blocks[index];
    if (text !== block.text) throw new Error("Word timings do not match the article.");
    const ranges = wordRanges(block);
    if (ranges.length !== words.length) throw new Error("Word timings do not match the article.");
    return words.map(([word, start, end], wordIndex) => {
      if (word !== ranges[wordIndex].toString()) throw new Error("Word timings do not match the article.");
      return { range: ranges[wordIndex], start, end };
    });
  });
}

function connectPlayer(audio, article) {
  const container = audio.parentElement;
  const player = container.querySelector(".ai-article-player");
  const button = player.querySelector(".ai-article-play");
  const closeButton = player.querySelector(".ai-article-close");
  const icon = button.querySelector("i");
  const progress = player.querySelector("input");
  const elapsed = player.querySelector("time");
  const navbar = document.querySelector("#navbar");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const highlight = globalThis.CSS?.highlights && globalThis.Highlight ? new Highlight() : null;
  if (highlight) CSS.highlights.set("article-narration", highlight);

  let cues = [];
  let active;
  let animation = 0;
  let nextScroll = 0;
  let showMiniPlayer = false;

  function navbarBottom() {
    return Math.max(0, navbar?.getBoundingClientRect().bottom ?? 0);
  }

  function follow(range) {
    if (audio.paused || audio.seeking || performance.now() < nextScroll) return;
    const line = range.getBoundingClientRect();
    const top = navbarBottom() + 16;
    const lowerLimit = top + (window.innerHeight - top) * 0.72;
    if (line.top >= top && line.bottom <= lowerLimit) return;
    const target = top + (window.innerHeight - top) * 0.22;
    nextScroll = performance.now() + 500;
    window.scrollBy({ top: line.top - target, behavior: reducedMotion.matches ? "instant" : "smooth" });
  }

  function update() {
    const time = audio.currentTime * 1000;
    let low = 0;
    let high = cues.length;
    while (low < high) {
      const middle = Math.floor((low + high) / 2);
      if (cues[middle].start <= time) low = middle + 1;
      else high = middle;
    }
    const cue = cues[low - 1];
    const next = !audio.ended && cue && time < cue.end ? cue.range : undefined;
    if (next !== active) {
      highlight?.clear();
      if (next) highlight?.add(next);
      active = next;
    }
    if (next) follow(next);
  }

  function tick() {
    update();
    if (!audio.paused && !audio.ended) animation = requestAnimationFrame(tick);
  }

  function updateControls() {
    const playing = !audio.paused && !audio.ended;
    const label = playing ? "Pause article" : "Play article";
    button.setAttribute("aria-label", label);
    button.title = label;
    icon.classList.toggle("fa-play", !playing);
    icon.classList.toggle("fa-pause", playing);
    const seconds = Math.floor(audio.currentTime);
    elapsed.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
    progress.value = audio.currentTime;
  }

  function positionPlayer() {
    const pastPlayer = container.getBoundingClientRect().bottom <= navbarBottom();
    player.classList.toggle("ai-article-player--floating", pastPlayer && showMiniPlayer);
    player.hidden = pastPlayer && !showMiniPlayer;
  }

  button.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch((error) => console.warn("Article narration:", error.message));
    } else {
      audio.pause();
    }
  });
  closeButton.addEventListener("click", () => {
    showMiniPlayer = false;
    audio.pause();
    positionPlayer();
  });
  audio.addEventListener("loadedmetadata", () => {
    progress.max = audio.duration;
    progress.disabled = false;
  });
  progress.addEventListener("input", () => {
    audio.currentTime = progress.valueAsNumber;
  });
  window.addEventListener("scroll", positionPlayer, { passive: true });
  window.addEventListener("resize", positionPlayer);
  for (const event of ["wheel", "touchmove"]) {
    window.addEventListener(
      event,
      () => {
        nextScroll = performance.now() + 2500;
      },
      { passive: true }
    );
  }

  audio.addEventListener("play", () => {
    cancelAnimationFrame(animation);
    nextScroll = 0;
    showMiniPlayer = true;
    player.classList.remove("ai-article-player--intro");
    updateControls();
    positionPlayer();
    tick();
  });
  for (const event of ["seeking", "seeked", "timeupdate", "pause", "ended"]) {
    audio.addEventListener(event, () => {
      updateControls();
      update();
    });
  }
  audio.addEventListener(
    "play",
    async () => {
      try {
        cues = await loadCues(audio, article);
        update();
      } catch (error) {
        console.warn("Article narration:", error.message);
      }
    },
    { once: true }
  );
  audio.hidden = true;
  positionPlayer();
}

const audio = document.querySelector("#ai-article-audio");
if (audio) connectPlayer(audio, audio.closest(".ai-engineering-article"));
