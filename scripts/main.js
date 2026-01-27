// --- 1. ESTADO GLOBAL ---
let carrito = JSON.parse(localStorage.getItem('carrito-deportes')) || [];

// --- 2. CARGA DE COMPONENTES ---
function incluirComponente(id, archivo) {
    fetch(archivo)
        .then(response => {
            if (response.ok) return response.text();
            throw new Error(`Error al cargar ${archivo}`);
        })
        .then(data => {
            document.getElementById(id).innerHTML = data;

            // Si cargamos el nav, actualizamos el numerito del carrito
            if (archivo.includes("nav.html")) {
                actualizarContadorNav();
                const navBar = document.getElementById('navbarNav');
                if (navBar && typeof bootstrap !== 'undefined') {
                    new bootstrap.Collapse(navBar, { toggle: false });
                }
            }
        })
        .catch(error => console.error(error));
}

// --- 3. LÓGICA CENTRAL DE DATOS ---
function actualizarTodo() {
    // Guardar
    localStorage.setItem('carrito-deportes', JSON.stringify(carrito));
    // Actualizar Interfaz del Carrito (si estamos en esa página)
    if (document.getElementById('products-placeholder')) {
        renderizarCarrito();
    }
    // Actualizar numerito en el Nav
    actualizarContadorNav();
}

function actualizarContadorNav() {
    const contador = document.getElementById('cart-count-badge');
    if (contador) {
        const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
        contador.innerText = totalItems;
        contador.style.display = totalItems > 0 ? 'inline-block' : 'none';
    }
}

// --- 4. ACCIONES DEL CARRITO ---
function agregarAlCarrito(producto) {
    const existe = carrito.find(item => item.id === producto.id);
    if (existe) {
        existe.cantidad++;
    } else {
        carrito.push(producto);
    }
    actualizarTodo();
    // En lugar de alert, podrías animar el icono del carrito aquí
}

function updateQuantity(id, change) {
    const item = carrito.find(item => item.id === id);
    if (item) {
        item.cantidad += change;
        if (item.cantidad <= 0) return removeItem(id);
        actualizarTodo();
    }
}

function removeItem(id) {
    carrito = carrito.filter(item => item.id !== id);
    actualizarTodo();
}

// --- 5. RENDERIZADO DE VISTA (CARRITO.HTML) ---
function renderizarCarrito() {
    const placeholder = document.getElementById('products-placeholder');
    if (!placeholder) return; // Si no estamos en la página de carrito, salimos

    const emptyMsg = document.getElementById('empty-cart');
    const cartContainer = document.getElementById('cart-items-container');
    const cartCountText = document.getElementById('cart-count-text');

    if (carrito.length === 0) {
        emptyMsg?.classList.remove('d-none');
        cartContainer?.classList.add('d-none');
        if (cartCountText) cartCountText.innerText = "0 productos";
        return;
    }

    emptyMsg?.classList.add('d-none');
    cartContainer?.classList.remove('d-none');

    const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    if (cartCountText) cartCountText.innerText = `${totalItems} productos`;

    placeholder.innerHTML = carrito.map(item => `
        <div class="cart-item p-3 border-bottom">
            <div class="row align-items-center">
                <div class="col-md-2 col-3">
                    <img src="${item.imagen}" class="img-fluid rounded" style="max-height: 80px;" alt="${item.nombre}">
                </div>
                <div class="col-md-5 col-9">
                    <h5 class="fw-bold mb-1">${item.nombre}</h5>
                    <p class="text-primary fw-bold mb-0">$${item.precio.toFixed(2)}</p>
                </div>
                <div class="col-md-3 col-6">
                    <div class="input-group input-group-sm">
                        <button class="btn btn-outline-secondary" onclick="updateQuantity('${item.id}', -1)">-</button>
                        <input type="text" class="form-control text-center" value="${item.cantidad}" readonly>
                        <button class="btn btn-outline-secondary" onclick="updateQuantity('${item.id}', 1)">+</button>
                    </div>
                </div>
                <div class="col-md-2 col-6 text-end">
                    <button class="btn btn-sm btn-outline-danger" onclick="removeItem('${item.id}')">Eliminar</button>
                </div>
            </div>
        </div>
    `).join('');

    calcularResumen();
}

function calcularResumen() {
    const subtotal = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    const shipping = subtotal > 0 ? 15.00 : 0;
    const total = subtotal + shipping;

    if (document.getElementById('subtotal')) {
        document.getElementById('subtotal').innerText = `$${subtotal.toFixed(2)}`;
        document.getElementById('shipping').innerText = `$${shipping.toFixed(2)}`;
        document.getElementById('total-compra').innerText = `$${total.toFixed(2)}`;
    }
}

// --- 6. EVENTOS ---
document.addEventListener("DOMContentLoaded", () => {
    incluirComponente("nav-placeholder", "nav.html");
    incluirComponente("product-placeholder", "productos.html");
    incluirComponente("contact-placeholder", "contact.html");
    incluirComponente("footer-placeholder", "footer.html");

    renderizarCarrito();
});

// Delegación de eventos para botones "Agregar"
document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-add-to-cart');
    if (btn) {
        const producto = {
            id: btn.dataset.id,
            nombre: btn.dataset.nombre,
            precio: parseFloat(btn.dataset.precio),
            imagen: btn.dataset.imagen,
            cantidad: 1
        };
        agregarAlCarrito(producto);
    }
});