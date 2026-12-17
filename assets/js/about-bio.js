const profile = document.querySelector(".about-profile");
const brand = document.querySelector("#navbar .navbar-brand.title");
const biography = document.querySelector(".about-bio");
const mobileAbout = matchMedia("(max-width: 575px)");

if (profile && brand) {
  const brandText = document.createRange();

  function updateProfileWidth() {
    if (!mobileAbout.matches) return;

    brandText.selectNodeContents(brand);
    const { left, width } = brandText.getBoundingClientRect();
    if (width > 0) {
      const introLeft = profile.parentElement.getBoundingClientRect().left;
      profile.style.setProperty("--about-brand-text-width", `${width}px`);
      profile.style.setProperty("--about-brand-text-offset", `${left - introLeft}px`);
    }
  }

  const observer = new ResizeObserver(updateProfileWidth);
  observer.observe(profile);
  observer.observe(brand);
  document.fonts.ready.then(updateProfileWidth);
  window.addEventListener("resize", updateProfileWidth, { passive: true });
}

const thirdParagraph = biography?.querySelector(":scope > p:nth-of-type(3)");
if (thirdParagraph) {
  const remainingText = document.createElement("div");
  remainingText.id = "about-bio-more";
  remainingText.className = "about-bio-more";
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "about-bio-toggle";
  toggle.setAttribute("aria-controls", remainingText.id);
  let expanded = false;
  let revealAnimation;

  // Keep the first two paragraphs visible and group all following content.
  let next = thirdParagraph;
  while (next) {
    const following = next.nextSibling;
    remainingText.append(next);
    next = following;
  }
  biography.append(remainingText, toggle);

  function updateBiography() {
    revealAnimation?.cancel();
    remainingText.hidden = mobileAbout.matches && !expanded;
    toggle.hidden = !mobileAbout.matches;
    toggle.setAttribute("aria-expanded", String(!remainingText.hidden));
    toggle.textContent = expanded ? "Read less" : "Read more";
  }

  toggle.addEventListener("click", () => {
    const previousTop = toggle.getBoundingClientRect().top;
    expanded = !expanded;
    updateBiography();

    // Keep the new text (or the collapsed button) where the reader tapped.
    const target = expanded ? remainingText : toggle;
    window.scrollBy({ top: target.getBoundingClientRect().top - previousTop, behavior: "instant" });

    if (expanded && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealAnimation = remainingText.animate(
        [
          { height: "0px", opacity: 0 },
          { height: `${remainingText.getBoundingClientRect().height}px`, opacity: 1 },
        ],
        { duration: 360, easing: "cubic-bezier(0.25, 0.1, 0.25, 1)" }
      );
    }
  });
  mobileAbout.addEventListener("change", updateBiography);
  window.addEventListener("resize", () => revealAnimation?.cancel(), { passive: true });
  updateBiography();
}
