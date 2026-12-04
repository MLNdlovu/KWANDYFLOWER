const garden = document.querySelector("#garden");
const replayButton = document.querySelector("#replay");
const pollen = document.querySelector("#pollen");

for (let index = 0; index < 18; index += 1) {
  const particle = document.createElement("span");
  particle.style.left = `${28 + Math.random() * 44}%`;
  particle.style.top = `${25 + Math.random() * 48}%`;
  particle.style.setProperty("--duration", `${4 + Math.random() * 5}s`);
  particle.style.setProperty("--delay", `${Math.random() * -8}s`);
  pollen.appendChild(particle);
}

replayButton.addEventListener("click", () => {
  garden.classList.add("replaying");
  void garden.offsetWidth;
  requestAnimationFrame(() => garden.classList.remove("replaying"));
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
