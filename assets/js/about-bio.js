const profile = document.querySelector(".about-profile");
const firstParagraph = document.querySelector(".about-bio > p:first-child");

if (profile && firstParagraph) {
  const mobile = matchMedia("(max-width: 575px)");
  const brand = document.querySelector("#navbar .navbar-brand.title");
  const brandText = document.createRange();
  const indentClass = "about-bio-keep-indent";
  const phrases = [...firstParagraph.querySelectorAll("[data-keep-together]")];

  function keepSingleTrailingLine() {
    firstParagraph.classList.remove(indentClass);
    const paragraph = firstParagraph.getBoundingClientRect();
    const lineHeight = parseFloat(getComputedStyle(firstParagraph).lineHeight);
    const profileBottom = profile.getBoundingClientRect().bottom + parseFloat(getComputedStyle(profile).marginBottom);
    const totalLines = Math.round(paragraph.height / lineHeight);
    const indentedLines = Math.ceil(Math.max(0, profileBottom - paragraph.top) / lineHeight);
    firstParagraph.classList.toggle(indentClass, totalLines - indentedLines === 1);
  }

  function largestWordGap() {
    const walker = document.createTreeWalker(firstParagraph, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    let largest = 0;
    while (walker.nextNode()) {
      const node = walker.currentNode;
      for (const space of node.data.matchAll(/ +/g)) {
        range.setStart(node, space.index);
        range.setEnd(node, space.index + space[0].length);
        largest = Math.max(largest, range.getBoundingClientRect().width);
      }
    }
    // A justified line with one word has no spaces, but can leave a large gap at the right.
    range.selectNodeContents(firstParagraph);
    const lineEnds = new Map();
    for (const rect of range.getClientRects()) {
      if (rect.width > 0) lineEnds.set(rect.top, Math.max(lineEnds.get(rect.top) ?? 0, rect.right));
    }
    const lastLine = Math.max(...lineEnds.keys());
    const rightEdge = firstParagraph.getBoundingClientRect().right;
    for (const [top, right] of lineEnds) {
      if (top < lastLine) largest = Math.max(largest, rightEdge - right);
    }
    return largest;
  }

  function setKeptPhrases(kept = []) {
    for (const phrase of phrases) {
      phrase.dataset.keepTogether = kept.includes(phrase) ? "true" : "";
    }
    if (mobile.matches) keepSingleTrailingLine();
  }

  function setHyphenation(mode) {
    if (mode) firstParagraph.dataset.hyphenation = mode;
    else delete firstParagraph.dataset.hyphenation;
  }

  function chooseWrap(maximumGap) {
    const lineHeight = parseFloat(getComputedStyle(firstParagraph).lineHeight);
    const phraseOptions = [phrases, ...phrases.map((phrase) => [phrase]), []];
    let best = { mode: "", kept: [], score: Infinity };
    // Let phrases wrap at word boundaries before adding syllable breaks.
    for (const mode of ["", "manual", "limited", "auto"]) {
      setHyphenation(mode);
      setKeptPhrases();
      const baseHeight = firstParagraph.getBoundingClientRect().height;
      for (const kept of phraseOptions) {
        setKeptPhrases(kept);
        if (firstParagraph.scrollWidth > firstParagraph.clientWidth) continue;

        const extraLines = Math.round((firstParagraph.getBoundingClientRect().height - baseHeight) / lineHeight);
        const score = largestWordGap() + Math.max(0, extraLines - 1) * 2;
        if (score <= maximumGap) return;
        if (score + 2 < best.score) best = { mode, kept, score };
      }
    }
    setHyphenation(best.mode);
    setKeptPhrases(best.kept);
  }

  function updateWrap() {
    firstParagraph.classList.remove(indentClass);
    setHyphenation();
    if (!mobile.matches) {
      setKeptPhrases(phrases);
      return;
    }

    if (brand) {
      brandText.selectNodeContents(brand);
      const { left, width } = brandText.getBoundingClientRect();
      if (width > 0) {
        const introLeft = profile.parentElement.getBoundingClientRect().left;
        profile.style.setProperty("--about-brand-text-width", `${width}px`);
        profile.style.setProperty("--about-brand-text-offset", `${left - introLeft}px`);
      }
    }

    chooseWrap(parseFloat(getComputedStyle(firstParagraph).fontSize) * 1.125);
  }

  const observer = new ResizeObserver(updateWrap);
  observer.observe(profile);
  if (brand) observer.observe(brand);
  document.fonts.ready.then(updateWrap);
  window.addEventListener("resize", updateWrap, { passive: true });
}
