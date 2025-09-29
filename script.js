// Elements
const revealBtn = document.getElementById("revealBtn");
const surprise = document.querySelector(".surprise");
const showPicsBtn = document.getElementById("showPicsBtn");
const gallery = document.querySelector(".gallery");
const videoBtn = document.getElementById("videoBtn");
const video = document.querySelector(".video");
const replayBtn = document.getElementById("replayBtn");
const bgMusic = document.getElementById("bgMusic");

// Play music when reveal button clicked
revealBtn.addEventListener("click", () => {
  document.querySelector(".container").style.display = "none";
  surprise.classList.remove("hidden");
  bgMusic.play();
  confettiExplosion();
});

// Show pictures
showPicsBtn.addEventListener("click", () => {
  gallery.classList.remove("hidden");
});

// Show video
videoBtn.addEventListener("click", () => {
  video.classList.remove("hidden");
});

// Replay
replayBtn.addEventListener("click", () => {
  window.location.reload();
});

// Confetti
function confettiExplosion() {
  const duration = 3 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }});
    confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }});
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}
