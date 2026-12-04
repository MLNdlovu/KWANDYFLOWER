const garden = document.querySelector("#garden");
const replayButton = document.querySelector("#replay");
const themeToggle = document.querySelector("#themeToggle");
const petalToggle = document.querySelector("#petalToggle");
const pollen = document.querySelector("#pollen");
const petals = document.querySelectorAll(".petals .petal");
let openingTimer;

petals.forEach((petal, index) => {
  const layer = Math.floor(index / 10);
  const position = index % 10;
  petal.style.setProperty("--fold-delay", `${layer * 35 + position * 18}ms`);
});

for (let index = 0; index < 18; index += 1) {
  const particle = document.createElement("span");
  particle.style.left = `${28 + Math.random() * 44}%`;
  particle.style.top = `${25 + Math.random() * 48}%`;
  particle.style.setProperty("--duration", `${4 + Math.random() * 5}s`);
  particle.style.setProperty("--delay", `${Math.random() * -8}s`);
  pollen.appendChild(particle);
}

replayButton.addEventListener("click", () => {
  window.clearTimeout(openingTimer);
  garden.classList.remove("is-closed", "opening");
  petalToggle.setAttribute("aria-expanded", "true");
  petalToggle.setAttribute("aria-label", "Close flower petals");
  petalToggle.title = "Close flower petals";
  garden.classList.add("replaying");
  void garden.offsetWidth;
  requestAnimationFrame(() => garden.classList.remove("replaying"));
});

themeToggle.addEventListener("click", () => {
  const nextTheme = garden.dataset.theme === "berry" ? "rose" : "berry";
  garden.dataset.theme = nextTheme;
  const nextLabel = nextTheme === "berry"
    ? "Switch to pink color theme"
    : "Switch to berry color theme";
  themeToggle.setAttribute("aria-label", nextLabel);
  themeToggle.title = nextLabel;
});

petalToggle.addEventListener("click", () => {
  window.clearTimeout(openingTimer);
  const shouldClose = !garden.classList.contains("is-closed");
  garden.classList.remove("opening");

  if (shouldClose) {
    garden.classList.add("is-closed");
  } else {
    garden.classList.remove("is-closed");
    garden.classList.add("opening");
    openingTimer = window.setTimeout(() => {
      garden.classList.remove("opening");
    }, 1400);
  }

  petalToggle.setAttribute("aria-expanded", String(!shouldClose));
  const nextLabel = shouldClose ? "Open flower petals" : "Close flower petals";
  petalToggle.setAttribute("aria-label", nextLabel);
  petalToggle.title = nextLabel;
});

garden.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch") return;
  const bounds = garden.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  garden.style.setProperty("--wind-x", `${(x * 8).toFixed(1)}px`);
  garden.style.setProperty("--wind-y", `${(y * 5).toFixed(1)}px`);
  garden.style.setProperty("--wind-angle", `${(x * 1.2).toFixed(2)}deg`);
});

garden.addEventListener("pointerleave", () => {
  garden.style.removeProperty("--wind-x");
  garden.style.removeProperty("--wind-y");
  garden.style.removeProperty("--wind-angle");
});
