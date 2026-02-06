window.addEventListener("DOMContentLoaded", () => {
  const root = document.querySelector("#bubbleGlobal");
  if (!root) return;

  // si ya hay burbujas no vuelvas a crear
  if (root.querySelector(".bubble")) return;

  const COUNT = 24;
  for (let i = 0; i < COUNT; i++) {
    const b = document.createElement("span");
    b.className = "bubble";

    const size = Math.random() * 36 + 10;
    const x = Math.random() * 100;
    const alpha = Math.random() * 0.35 + 0.18;
    const dur = Math.random() * 10 + 10;
    const drift = (Math.random() * 2 - 1) * 28;
    const driftDur = Math.random() * 4 + 4;

    b.style.setProperty("--size", `${size}px`);
    b.style.setProperty("--x", `${x}%`);
    b.style.setProperty("--alpha", alpha.toFixed(2));
    b.style.setProperty("--dur", `${dur.toFixed(1)}s`);
    b.style.setProperty("--drift", `${drift.toFixed(0)}px`);
    b.style.setProperty("--driftDur", `${driftDur.toFixed(1)}s`);

    b.style.animationDelay = `${(-Math.random() * dur).toFixed(1)}s`;

    root.appendChild(b);
  }
});
