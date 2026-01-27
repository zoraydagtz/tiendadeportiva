/* =========================================================
   COMPONENTES (NAV/SECCIONES/FOOTER)
   ========================================================= */

function incluirComponente(id, archivo, onLoad) {
  const host = document.getElementById(id);
  if (!host) return false;

  fetch(archivo)
    .then((r) => {
      if (!r.ok) throw new Error(`Error al cargar ${archivo}`);
      return r.text();
    })
    .then((html) => {
      host.innerHTML = html;
      if (typeof onLoad === "function") onLoad(host);
    })
    .catch((e) => console.error(e));

  return true;
}

/* =========================================================
   CARRITO — storage + helpers
   ========================================================= */

const STORAGE_KEY = "carrito-deportes";

/** @type {{id:string|number, nombre:string, precio:number, imagen:string, cantidad:number}[]} */
let carrito = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
}

function safeSetText(id, text) {
  const el = document.getElementById(id);
  if (el) el.innerText = text;
}

function getCartItemCount() {
  return carrito.reduce((acc, item) => acc + Number(item.cantidad ?? 1), 0);
}

function updateNavCartCount() {
  const badge = document.getElementById("carrito-contador");
  if (!badge) return;
  badge.innerText = String(getCartItemCount());
}

function parsePrice(text) {
  if (!text) return 0;
  const n = Number(String(text).replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

function slugIdFromName(name) {
  return String(name || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "");
}

/**
 * Construye un producto desde:
 * - dataset del botón (si existe)
 * - o dataset del article (product-card/offer-card)
 * - o DOM (h3 + img + precio)
 */
function getProductFromElement(el) {
  if (!el) return null;

  // 1) Si el elemento tiene dataset útil
  const ds = el.dataset || {};
  let id = ds.id || ds.productId || "";
  let nombre = ds.nombre || ds.name || "";
  let precio = ds.precio || ds.price || "";
  let imagen = ds.imagen || ds.image || "";

  // 2) Si faltan cosas, buscar el card padre
  const productCard = el.closest?.(".product-card");
  const offerCard = el.closest?.(".offer-card");
  const card = productCard || offerCard;

  if (card) {
    const cds = card.dataset || {};

    if (!id) id = cds.id || "";
    if (!precio) precio = cds.precio || "";

    if (!nombre) {
      const nameEl =
        card.querySelector(".product-name") ||
        card.querySelector(".offer-name");
      if (nameEl) nombre = nameEl.textContent.trim();
    }

    if (!imagen) {
      const imgEl =
        card.querySelector("img.product-image") ||
        card.querySelector("img.offer-image") ||
        card.querySelector("img");
      if (imgEl?.getAttribute("src")) imagen = imgEl.getAttribute("src");
    }

    // Si el precio no viene por dataset, tomarlo del DOM
    if (!precio) {
      const priceEl =
        card.querySelector(".product-price") ||
        card.querySelector(".offer-price");
      if (priceEl) precio = priceEl.textContent;
    }
  }

  const precioNum = typeof precio === "number" ? precio : parsePrice(precio);

  // id fallback: si no existe, lo generamos desde nombre
  const finalId = id || slugIdFromName(nombre);

  if (!finalId) return null;

  return {
    id: finalId,
    nombre: nombre || "Producto",
    precio: precioNum,
    imagen: imagen || "",
  };
}

function addToCart(product, { redirect = false } = {}) {
  if (!product || !product.id) return;

  const idx = carrito.findIndex((p) => String(p.id) === String(product.id));
  if (idx >= 0) {
    carrito[idx].cantidad = Number(carrito[idx].cantidad ?? 1) + 1;
  } else {
    carrito.push({
      id: product.id,
      nombre: product.nombre,
      precio: Number(product.precio ?? 0),
      imagen: product.imagen,
      cantidad: 1,
    });
  }

  saveCart();
  updateNavCartCount();
  renderizarCarrito();

  if (redirect) window.location.href = "carrito.html";
}

/* =========================================================
   NAV — init post inyección
   ========================================================= */

function initNavAfterInject() {
  const navBar = document.getElementById("navbarNav");
  if (navBar && typeof bootstrap !== "undefined") {
    new bootstrap.Collapse(navBar, { toggle: false });
  }

  const btnCarrito = document.getElementById("btn-carrito");
  if (btnCarrito) {
    btnCarrito.addEventListener("click", () => {
      window.location.href = "carrito.html";
    });
  }

  updateNavCartCount();
}

/* =========================================================
   CLICK HANDLERS — delegación global (SOLUCIÓN CLAVE)
   ========================================================= */

function initGlobalCartButtons() {
  document.addEventListener("click", (e) => {
    // AÑADIR (cards productos)
    const addBtn = e.target.closest?.(".btn-add");
    if (addBtn) {
      e.preventDefault();
      const product = getProductFromElement(addBtn);
      addToCart(product, { redirect: false });
      return;
    }

    // COMPRAR (cards productos)
    const buyBtn = e.target.closest?.(".btn-buy");
    if (buyBtn) {
      e.preventDefault();
      const product = getProductFromElement(buyBtn);
      addToCart(product, { redirect: true });
      return;
    }

    // COMPRAR (cards ofertas)
    const offerBuy = e.target.closest?.(".btn-offer-primary");
    if (offerBuy) {
      e.preventDefault();
      const product = getProductFromElement(offerBuy);
      addToCart(product, { redirect: true });
      return;
    }
  });
}

/* =========================================================
   CARRITO — render
   ========================================================= */

function renderizarCarrito() {
  const placeholder = document.getElementById("products-placeholder");
  const emptyMsg = document.getElementById("empty-cart");
  const cartContainer = document.getElementById("cart-items-container");

  if (!placeholder || !emptyMsg || !cartContainer) return;

  updateNavCartCount();

  if (!carrito.length) {
    emptyMsg.classList.remove("d-none");
    cartContainer.classList.add("d-none");
    safeSetText("cart-count-text", "0 productos");
    calcularResumen();
    return;
  }

  emptyMsg.classList.add("d-none");
  cartContainer.classList.remove("d-none");

  safeSetText("cart-count-text", `${getCartItemCount()} productos`);

  placeholder.innerHTML = carrito
    .map((item) => {
      const cantidad = Number(item.cantidad ?? 1);
      const precio = Number(item.precio ?? 0);

      return `
        <div class="cart-item p-3 border-bottom">
          <div class="row align-items-center g-3">
            <div class="col-md-2 col-3">
              <div class="product-image bg-light-blue text-primary rounded d-flex align-items-center justify-content-center" style="height: 80px;">
                <img src="${item.imagen}" class="img-fluid p-2" alt="${item.nombre}">
              </div>
            </div>

            <div class="col-md-5 col-9">
              <h5 class="fw-bold mb-1">${item.nombre}</h5>
              <p class="text-muted small mb-2">Equipo profesional DiveMaster</p>
              <p class="text-primary fw-bold mb-0">$${precio.toFixed(2)}</p>
            </div>

            <div class="col-md-3 col-6">
              <div class="input-group input-group-sm" style="max-width: 140px;">
                <button class="btn btn-outline-secondary" type="button" onclick="updateQuantity('${item.id}', -1)">-</button>
                <input type="text" class="form-control text-center" value="${cantidad}" readonly>
                <button class="btn btn-outline-secondary" type="button" onclick="updateQuantity('${item.id}', 1)">+</button>
              </div>
            </div>

            <div class="col-md-2 col-6 text-end">
              <h5 class="fw-bold text-dark-blue">$${(precio * cantidad).toFixed(2)}</h5>
              <button class="btn btn-link text-danger p-0" onclick="removeItem('${item.id}')">
                <i class="bi bi-trash3"></i> Eliminar
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  calcularResumen();
}

function updateQuantity(id, change) {
  const idx = carrito.findIndex((item) => String(item.id) === String(id));
  if (idx === -1) return;

  carrito[idx].cantidad = Number(carrito[idx].cantidad ?? 1) + change;

  if (carrito[idx].cantidad <= 0) {
    removeItem(id);
    return;
  }

  saveCart();
  updateNavCartCount();
  renderizarCarrito();
}

function removeItem(id) {
  carrito = carrito.filter((item) => String(item.id) !== String(id));
  saveCart();
  updateNavCartCount();
  renderizarCarrito();
}

function calcularResumen() {
  const subtotal = carrito.reduce((acc, item) => {
    const cantidad = Number(item.cantidad ?? 1);
    const precio = Number(item.precio ?? 0);
    return acc + precio * cantidad;
  }, 0);

  const shipping = subtotal > 0 ? 15.0 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  safeSetText("subtotal", `$${subtotal.toFixed(2)}`);
  safeSetText("shipping", `$${shipping.toFixed(2)}`);
  safeSetText("tax", `$${tax.toFixed(2)}`);
  safeSetText("total-compra", `$${total.toFixed(2)}`);
}

/* =========================================================
   BOOT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  incluirComponente("nav-placeholder", "nav.html", initNavAfterInject);
  incluirComponente("footer-placeholder", "footer.html");
  incluirComponente("product-placeholder", "productos.html"); // ya no dependemos del callback
  incluirComponente("contact-placeholder", "contact.html");

  initGlobalCartButtons();
  renderizarCarrito();
  updateNavCartCount();
});
