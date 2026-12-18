function formatTime(seconds) {
  const elapsed = Math.floor(seconds);
  return `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, "0")}`;
}

for (const player of document.querySelectorAll(".demo-video-player")) {
  const video = player.querySelector("video");
  const controls = player.querySelector(".demo-video-controls");
  const playButton = controls.querySelector("button");
  const timeline = controls.querySelector("input");
  const time = controls.querySelector(".demo-video-time");
  const status = player.querySelector(".demo-video-status");

  function updateControls() {
    const hasDuration = Number.isFinite(video.duration) && video.duration > 0;
    playButton.textContent = video.paused || video.ended ? "Play" : "Pause";
    timeline.disabled = !hasDuration;
    timeline.max = hasDuration ? video.duration : 0;
    timeline.value = video.currentTime;
    const currentTime = formatTime(video.currentTime);
    const totalTime = hasDuration ? formatTime(video.duration) : "–:––";
    timeline.setAttribute("aria-valuetext", `${currentTime} of ${totalTime}`);
    time.textContent = `${currentTime} / ${totalTime}`;
  }

  function togglePlayback() {
    status.hidden = true;
    if (video.paused || video.ended) {
      video.play().catch((error) => {
        if (error.name === "AbortError") return;
        status.hidden = false;
        status.textContent = "The video couldn't start. Try pressing Play again.";
      });
    } else {
      video.pause();
    }
  }

  playButton.addEventListener("click", togglePlayback);
  video.addEventListener("click", togglePlayback);
  timeline.addEventListener("input", () => {
    video.currentTime = timeline.valueAsNumber;
  });
  for (const event of ["loadedmetadata", "durationchange", "timeupdate", "play", "pause", "ended"]) {
    video.addEventListener(event, updateControls);
  }

  video.controls = false;
  controls.hidden = false;
  updateControls();
}
