console.log("anime:", typeof anime);

// Función scroll a productos (segura)
const goProducts = () => {
  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
};

// Clicks (seguros)
document.getElementById("ctaProducts")?.addEventListener("click", goProducts);
document.getElementById("ctaOffers")?.addEventListener("click", goProducts);
document.getElementById("scrollHint")?.addEventListener("click", goProducts);

// Animación suave del hint "SCROLL ↓"
anime({
  targets: ".spline-cover",
  translateY: [0, 8],
  direction: "alternate",
  easing: "easeInOutSine",
  duration: 1100,
  loop: true,
});

// Mini pulse del circulito de la flecha
anime({
  targets: ".spline-cover .arrow",
  scale: [1, 1.08],
  direction: "alternate",
  easing: "easeInOutSine",
  duration: 900,
  loop: true,
});

// ====== Animación de botones tipo burbuja (flotando) ======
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
