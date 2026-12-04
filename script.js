const rings = [
  { element: document.querySelector("#ringBack"), count: 12, offset: 0 },
  { element: document.querySelector("#ringMiddle"), count: 10, offset: 5 },
  { element: document.querySelector("#ringInner"), count: 8, offset: 12 },
];

rings.forEach(({ element, count, offset }) => {
  for (let index = 0; index < count; index += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.setProperty("--angle", `${(360 / count) * index}deg`);
    petal.style.setProperty("--petal-scale", "1");
    petal.style.setProperty("--delay", `${0.55 + offset * 0.025 + index * 0.035}s`);
    element.appendChild(petal);
  }
});

const sparkles = document.querySelector("#sparkles");
for (let index = 0; index < 24; index += 1) {
  const sparkle = document.createElement("span");
  sparkle.className = "sparkle";
  sparkle.style.left = `${8 + Math.random() * 84}%`;
  sparkle.style.top = `${8 + Math.random() * 82}%`;
  sparkle.style.setProperty("--duration", `${3 + Math.random() * 4}s`);
  sparkle.style.setProperty("--delay", `${Math.random() * -5}s`);
  sparkle.style.transform = `scale(${0.35 + Math.random() * 0.8})`;
  sparkles.appendChild(sparkle);
}

const garden = document.querySelector("#garden");
const bloomButton = document.querySelector("#bloomButton");
const message = document.querySelector("#message");
let bloomCount = 0;

const messages = [
  "This flower is for you — soft, bright, and full of love.",
  "For every ordinary day that deserves something beautiful.",
  "A little reminder: you make the world feel lighter.",
];

bloomButton.addEventListener("click", () => {
  garden.classList.remove("blooming");
  void garden.offsetWidth;
  garden.classList.add("blooming");
  bloomCount += 1;
  message.animate(
    [
      { opacity: 0, transform: "translateY(8px)" },
      { opacity: 1, transform: "translateY(0)" },
    ],
    { duration: 500, easing: "ease-out" }
  );
  message.textContent = messages[bloomCount % messages.length];
  bloomButton.querySelector("span").textContent =
    bloomCount % 2 === 0 ? "Bloom again" : "It bloomed";

  window.setTimeout(() => {
    garden.classList.remove("blooming");
  }, 1400);
});
