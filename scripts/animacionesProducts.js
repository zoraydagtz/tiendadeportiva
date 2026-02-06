(() => {
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (prefersReduced) return;

  const sections = document.querySelectorAll(".section-water");
  if (!sections.length) return;

  // Ajusta densidad aquí
  const BUBBLES_PER_SECTION = 14; // 10–18 se ve bien

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function ensureField(section) {
    // Si ya existe, no lo duplicamos
    let field = section.querySelector(".bubble-field");
    if (field) return field;

    field = document.createElement("div");
    field.className = "bubble-field";
    field.setAttribute("aria-hidden", "true");

    // Lo insertamos al inicio de la sección para que quede detrás del contenido
    // (Tu CSS .water-content tiene z-index: 1, y bubble-field irá abajo con z-index: 0)
    section.insertBefore(field, section.firstChild);

    return field;
  }

  function makeBubble() {
    const b = document.createElement("span");
    b.className = "bg-bubble";

    const size = rand(10, 54); // px
    const x = rand(0, 100); // vw
    const alpha = rand(0.18, 0.55);

    const dur = rand(10, 22); // seconds
    const driftDur = rand(4, 9);
    const drift = `${rand(-18, 18)}px`;

    b.style.setProperty("--size", `${size}px`);
    b.style.setProperty("--x", `${x}vw`);
    b.style.setProperty("--alpha", alpha.toFixed(2));
    b.style.setProperty("--dur", `${dur}s`);
    b.style.setProperty("--driftDur", `${driftDur}s`);
    b.style.setProperty("--drift", drift);

    if (size < 22) b.classList.add("is-small");

    // Stagger: que no arranquen todas desde abajo a la vez
    b.style.animationDelay = `${rand(-dur, 0)}s, ${rand(-driftDur, 0)}s`;

    // Reciclaje en cada iteración de bubbleRise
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

  // Crear burbujas por sección
  sections.forEach((section) => {
    const field = ensureField(section);

    // Limpia y crea
    field.innerHTML = "";
    for (let i = 0; i < BUBBLES_PER_SECTION; i++) {
      field.appendChild(makeBubble());
    }
  });
})();
