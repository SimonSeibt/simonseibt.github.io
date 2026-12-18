(() => {
  document.querySelectorAll(".demo-video-frame").forEach((frame) => {
    function resizePlayer() {
      const width = frame.getBoundingClientRect().width;
      if (!width) return;
      frame.style.setProperty("--demo-video-scale", width / 854);
      frame.classList.add("demo-video-frame--scaled");
    }

    new ResizeObserver(resizePlayer).observe(frame);
    resizePlayer();
  });
})();
