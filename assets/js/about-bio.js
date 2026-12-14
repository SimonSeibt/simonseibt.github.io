const profile = document.querySelector(".about-profile");
const firstParagraph = document.querySelector(".about-bio > p:first-child");

if (profile && firstParagraph) {
  const mobile = matchMedia("(max-width: 575px)");
  const brand = document.querySelector("#navbar .navbar-brand.title");
  const brandText = document.createRange();
  const indentClass = "about-bio-keep-indent";

  function updateWrap() {
    firstParagraph.classList.remove(indentClass);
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

    const paragraph = firstParagraph.getBoundingClientRect();
    const lineHeight = parseFloat(getComputedStyle(firstParagraph).lineHeight);
    const profileBottom = profile.getBoundingClientRect().bottom + parseFloat(getComputedStyle(profile).marginBottom);
    const totalLines = Math.round(paragraph.height / lineHeight);
    const indentedLines = Math.ceil(Math.max(0, profileBottom - paragraph.top) / lineHeight);
    firstParagraph.classList.toggle(indentClass, totalLines - indentedLines === 1);
  }

  const observer = new ResizeObserver(updateWrap);
  observer.observe(profile);
  if (brand) observer.observe(brand);
  document.fonts.ready.then(updateWrap);
  window.addEventListener("resize", updateWrap, { passive: true });
}
