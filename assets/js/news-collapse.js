(() => {
  const cards = document.querySelectorAll(".update-card--news");
  const feed = cards[0]?.closest(".updates-feed--scrollable");
  const visibleCards = Array.from(cards).slice(0, 4);

  if (feed && cards.length > visibleCards.length) {
    const list = feed.querySelector(".updates-list");
    const dates = visibleCards.map((card) => card.querySelector(".update-date"));
    const resizeFeed = () => {
      const verticalInsets = (element) => {
        const style = getComputedStyle(element);
        return (
          parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) + parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth)
        );
      };
      const cardsHeight = visibleCards.reduce((total, card, index) => total + dates[index].getBoundingClientRect().height + verticalInsets(card), 0);
      const gaps = parseFloat(getComputedStyle(list).rowGap) * (visibleCards.length - 1);
      feed.style.maxHeight = `${cardsHeight + gaps + verticalInsets(feed)}px`;
    };

    const feedObserver = new ResizeObserver(resizeFeed);
    feedObserver.observe(feed);
    dates.forEach((date) => feedObserver.observe(date));
    resizeFeed();
  }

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
