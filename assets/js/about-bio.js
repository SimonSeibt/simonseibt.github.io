const profile = document.querySelector(".about-profile");
const firstParagraph = document.querySelector(".about-bio > p:first-child");

if (profile && firstParagraph) {
  const mobile = matchMedia("(max-width: 575px)");
  const indentClass = "about-bio-keep-indent";

  function updateWrap() {
    firstParagraph.classList.remove(indentClass);
    if (!mobile.matches) return;

    const paragraph = firstParagraph.getBoundingClientRect();
    const lineHeight = parseFloat(getComputedStyle(firstParagraph).lineHeight);
    const profileBottom = profile.getBoundingClientRect().bottom + parseFloat(getComputedStyle(profile).marginBottom);
    const totalLines = Math.round(paragraph.height / lineHeight);
    const indentedLines = Math.ceil(Math.max(0, profileBottom - paragraph.top) / lineHeight);
    firstParagraph.classList.toggle(indentClass, totalLines - indentedLines === 1);
  }

  const observer = new ResizeObserver(updateWrap);
  observer.observe(profile);
  document.fonts.ready.then(updateWrap);
  window.addEventListener("resize", updateWrap, { passive: true });
}
