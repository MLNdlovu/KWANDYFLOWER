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
  garden.classList.remove("replaying");

  const flower = document.querySelector("#flowerDrawing");
  flower.animate(
    [
      { transform: "scale(0.96) translateY(8px)" },
      { transform: "scale(1) translateY(0)" },
    ],
    {
      duration: 700,
      easing: "cubic-bezier(.16,.78,.25,1)",
    }
  );
});
