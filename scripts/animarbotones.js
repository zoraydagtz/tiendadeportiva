console.log("anime:", typeof anime);

/* =========================================================
   SCROLL A PRODUCTOS (seguro)
   ========================================================= */
const goProducts = () => {
  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
};

document.getElementById("ctaProducts")?.addEventListener("click", goProducts);
document.getElementById("ctaOffers")?.addEventListener("click", goProducts);
document.getElementById("scrollHint")?.addEventListener("click", goProducts);

/* =========================================================
   HERO (se queda tal cual: perfecto)
   ========================================================= */

// Hint "SCROLL ↓"
anime({
  targets: ".spline-cover",
  translateY: [0, 8],
  direction: "alternate",
  easing: "easeInOutSine",
  duration: 1100,
  loop: true,
});

// Mini pulse del circulito
anime({
  targets: ".spline-cover .arrow",
  scale: [1, 1.08],
  direction: "alternate",
  easing: "easeInOutSine",
  duration: 900,
  loop: true,
});

// Botones del hero flotando
anime({
  targets: ".hero-actions .btn",
  translateY: (el, i) => [0, i === 0 ? -10 : -7],
  translateX: (el, i) => [0, i === 0 ? 6 : -5],
  rotate: (el, i) => [0, i === 0 ? 1.5 : -1],
  direction: "alternate",
  easing: "easeInOutSine",
  duration: (el, i) => (i === 0 ? 2400 : 2800),
  delay: anime.stagger(160),
  loop: true,
});

/* =========================================================
   SHOP (después del hero): sutil y profesional
   - Flota el contenedor de categorías (sí)
   - Categorías individuales (NO se mueven)
   - Productos (flotan muy leve)
   ========================================================= */

let shopBubblesStarted = false;

const prefersReducedMotion = () =>
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const startShopMotion = () => {
  const sidebar = document.querySelector(".shop-sidebar");
  const products = document.querySelectorAll(".product-card");

  // Todavía no está en el DOM
  if (!sidebar) return false;

  // Evita iniciar dos veces
  if (shopBubblesStarted) return true;
  shopBubblesStarted = true;

  // Si el usuario prefiere menos movimiento, no animamos el shop
  if (prefersReducedMotion()) return true;

  // 1) Sidebar de categorías: flotación tenue pero visible
  anime({
    targets: sidebar,
    translateY: [0, -6], // 👈 antes -16 (muy exagerado)
    rotate: [0, 0.25], // 👈 casi imperceptible, elegante
    direction: "alternate",
    easing: "easeInOutSine",
    duration: 2600, // más lento = más “premium”
    loop: true,
  });

  // 2) Productos: movimiento muy sutil, pero sí se nota
  if (products.length) {
    anime({
      targets: products,
      translateY: [0, -6], // igual que sidebar
      rotate: [0, 0.25], // igual que sidebar
      direction: "alternate",
      easing: "easeInOutSine",
      duration: 2100, // igual que sidebar
      delay: anime.stagger(120),
      loop: true,
    });
  }

  return true;
};

// Boot: espera a que exista el DOM (porque se inserta después)
const bootShopMotion = () => {
  if (typeof anime === "undefined") return;
  if (startShopMotion()) return;
  setTimeout(bootShopMotion, 200);
};

bootShopMotion();
