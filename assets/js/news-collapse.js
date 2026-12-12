(() => {
  const cards = document.querySelectorAll(".update-card--news");

  cards.forEach((card) => {
    const date = card.querySelector(".update-date");
    const content = card.querySelector(".update-content");
    const toggle = card.querySelector(".update-news-toggle");
    const heading = content.querySelector("font > b, .update-title");
    const title = (heading || content).textContent.trim().replace(/\s+/g, " ");
    const label = `${title} (${date.dateTime})`;

    const setExpanded = (expanded) => {
      card.classList.toggle("news-collapsed", !expanded);
      content.inert = !expanded;
      toggle.setAttribute("aria-expanded", String(expanded));
      toggle.setAttribute("aria-label", `${expanded ? "Collapse" : "Expand"} news: ${label}`);
    };

    const updatePreview = () => {
      const height = date.getBoundingClientRect().height;
      const lineHeight = parseFloat(getComputedStyle(content).lineHeight);
      card.style.setProperty("--news-preview-height", `${height}px`);
      card.style.setProperty("--news-preview-lines", Math.max(1, Math.floor(height / lineHeight)));
      const overflows = content.scrollHeight > height + 1;
      const wasExpanded = !toggle.hidden && toggle.getAttribute("aria-expanded") === "true";
      toggle.hidden = !overflows;
      card.classList.toggle("news-collapsible", overflows);
      setExpanded(!overflows || wasExpanded);
    };

    toggle.addEventListener("click", () => {
      setExpanded(toggle.getAttribute("aria-expanded") !== "true");
    });

    card.addEventListener("click", (event) => {
      if (toggle.hidden || event.target.closest("a, button") || window.getSelection().toString()) return;
      toggle.click();
    });

    const resizeObserver = new ResizeObserver(updatePreview);
    resizeObserver.observe(date);
    resizeObserver.observe(content);
    updatePreview();
    document.fonts.ready.then(updatePreview);
  });
})();
