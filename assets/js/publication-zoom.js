document.addEventListener(
  "medium-zoom:open",
  (event) => {
    if (!event.target.matches(".publications img[data-zoomable]")) return;

    let container = null;
    if (matchMedia("(min-width: 576px)").matches) {
      const { clientWidth: width, clientHeight: height } = document.documentElement;
      container = {
        width,
        height,
        left: width * 0.125,
        right: width * 0.125,
        top: height * 0.125,
        bottom: height * 0.125,
      };
    }

    event.detail.zoom.update({ container });
  },
  true
);
