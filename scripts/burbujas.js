// scripts/burbujas.js
(() => {
  function initBubbles() {
    const field = document.getElementById("bubbleField");
    if (!field) return;

    // Evita duplicar burbujas si se reinicializa
    field.innerHTML = "";

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const BUBBLES = 18;

    function rand(min, max) {
      return Math.random() * (max - min) + min;
    }

    function makeBubble() {
      const b = document.createElement("span");
      b.className = "bubble";

      const size = rand(10, 54);
      const x = rand(0, 100);
      const alpha = rand(0.18, 0.55);
      const dur = rand(10, 22);
      const driftDur = rand(4, 9);
      const drift = `${rand(-18, 18)}px`;

      b.style.setProperty("--size", `${size}px`);
      b.style.setProperty("--x", `${x}vw`);
      b.style.setProperty("--alpha", alpha.toFixed(2));
      b.style.setProperty("--dur", `${dur}s`);
      b.style.setProperty("--driftDur", `${driftDur}s`);
      b.style.setProperty("--drift", drift);

      if (size < 22) b.classList.add("is-small");

      b.style.animationDelay = `${rand(-dur, 0)}s, ${rand(-driftDur, 0)}s`;

      b.addEventListener("animationiteration", (e) => {
        if (e.animationName !== "bubbleRise") return;

        const newSize = rand(10, 54);
        b.style.setProperty("--size", `${newSize}px`);
        b.style.setProperty("--x", `${rand(0, 100)}vw`);
        b.style.setProperty("--alpha", rand(0.18, 0.55).toFixed(2));
        b.style.setProperty("--dur", `${rand(10, 22)}s`);
        b.style.setProperty("--driftDur", `${rand(4, 9)}s`);
        b.style.setProperty("--drift", `${rand(-18, 18)}px`);

        b.classList.toggle("is-small", newSize < 22);
      });

      return b;
    }

    for (let i = 0; i < BUBBLES; i++) {
      field.appendChild(makeBubble());
    }
  }

  document.addEventListener("DOMContentLoaded", initBubbles);
  document.addEventListener("bubbles:init", initBubbles);
})();
