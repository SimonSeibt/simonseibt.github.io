const profile = document.querySelector(".about-profile");
const firstParagraph = document.querySelector(".about-bio > p:first-child");

if (profile && firstParagraph) {
  const mobile = matchMedia("(max-width: 575px)");
  const narrow = matchMedia("(width < 390px)");
  const brand = document.querySelector("#navbar .navbar-brand.title");
  const brandText = document.createRange();
  const indentClass = "about-bio-keep-indent";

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

  function updateWrap() {
    firstParagraph.classList.remove(indentClass);
    delete firstParagraph.dataset.hyphenation;
    if (!mobile.matches) return;

    if (brand) {
      brandText.selectNodeContents(brand);
      const { left, width } = brandText.getBoundingClientRect();
      if (width > 0) {
        const introLeft = profile.parentElement.getBoundingClientRect().left;
        profile.style.setProperty("--about-brand-text-width", `${width}px`);
        profile.style.setProperty("--about-brand-text-offset", `${left - introLeft}px`);
      }
    }

    keepSingleTrailingLine();
    if (!narrow.matches) return;

    const fontSize = parseFloat(getComputedStyle(firstParagraph).fontSize);
    const maximumGap = fontSize * 2;
    let bestGap = largestWordGap();
    if (bestGap <= maximumGap) return;

    let bestMode;
    for (const mode of ["limited", "auto"]) {
      if (bestGap <= maximumGap) break;
      firstParagraph.dataset.hyphenation = mode;
      keepSingleTrailingLine();
      const gap = largestWordGap();
      // Keep fewer breaks when allowing more barely changes the longest gap.
      if (gap + 2 < bestGap) {
        bestGap = gap;
        bestMode = mode;
      }
    }
    if (bestMode) firstParagraph.dataset.hyphenation = bestMode;
    else delete firstParagraph.dataset.hyphenation;
    keepSingleTrailingLine();
  }

  const observer = new ResizeObserver(updateWrap);
  observer.observe(profile);
  if (brand) observer.observe(brand);
  document.fonts.ready.then(updateWrap);
  window.addEventListener("resize", updateWrap, { passive: true });
}
