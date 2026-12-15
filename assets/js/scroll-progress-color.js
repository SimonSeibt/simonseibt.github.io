const progress = document.getElementById("progress");

const rainbowStops = [
  { position: 0, hue: 252, yellow: 0 },
  { position: 0.64, hue: 91, yellow: 0 },
  { position: 0.74, hue: 55, yellow: 1 },
  { position: 0.82, hue: 48, yellow: 1 },
  { position: 0.91, hue: 24, yellow: 0 },
  { position: 1, hue: 0, yellow: 0 },
];

function updateProgressColor() {
  const position = progress.position;
  const nextIndex = rainbowStops.findIndex((stop, index) => index > 0 && position <= stop.position);
  const start = rainbowStops[nextIndex - 1];
  const end = rainbowStops[nextIndex];
  const fraction = (position - start.position) / (end.position - start.position);
  const hue = start.hue + (end.hue - start.hue) * fraction;
  const yellow = start.yellow + (end.yellow - start.yellow) * fraction;

  progress.style.setProperty("--scroll-progress-hue", hue);
  progress.style.setProperty("--scroll-progress-yellow", yellow);
}

updateProgressColor();
new MutationObserver(updateProgressColor).observe(progress, { attributeFilter: ["value", "max"] });

new ResizeObserver(() => {
  progress.max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  progress.value = window.scrollY;
}).observe(document.body);
