function incluirComponente(id, archivo) {
    fetch(archivo)
        .then(response => {
            if (response.ok) return response.text();
            throw new Error(`Error al cargar ${archivo}`);
        })
        .then(data => {
            document.getElementById(id).innerHTML = data;

            // --- ESTE ES EL PASO CLAVE ---
            // Si el archivo cargado es el nav, inicializamos Bootstrap manualmente
            if (archivo.includes("nav.html")) {
                const navBar = document.getElementById('navbarNav');
                if (navBar && typeof bootstrap !== 'undefined') {
                    // Inicializamos el componente Collapse
                    new bootstrap.Collapse(navBar, { toggle: false });
                }
            }
        })
        .catch(error => console.error(error));
}

document.addEventListener("DOMContentLoaded", () => {
    incluirComponente("nav-placeholder", "nav.html");
    incluirComponente("product-placeholder", "productos.html");
    incluirComponente("contact-placeholder", "contact.html");
    incluirComponente("footer-placeholder", "footer.html");
});


let carrito = JSON.parse(localStorage.getItem('carrito-deportes')) || [];

function renderizarCarrito() {
    const placeholder = document.getElementById('products-placeholder');
    const emptyMsg = document.getElementById('empty-cart');
    const cartContainer = document.getElementById('cart-items-container');
    const cartCountText = document.getElementById('cart-count-text');

    if (!placeholder) return;

    if (carrito.length === 0) {
        emptyMsg.classList.remove('d-none');
        cartContainer.classList.add('d-none');
        cartCountText.innerText = "0 productos";
        actualizarTotales(0);
        return;
    }

    emptyMsg.classList.add('d-none');
    cartContainer.classList.remove('d-none');

    // Actualizar texto de cantidad
    const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    cartCountText.innerText = `${totalItems} productos`;

    placeholder.innerHTML = carrito.map(item => `
        <div class="cart-item p-3 border-bottom">
            <div class="row align-items-center">
                <div class="col-md-2 col-3">
                    <div class="product-image bg-light-blue text-primary rounded d-flex align-items-center justify-content-center" style="height: 80px;">
                        <img src="${item.imagen}" class="img-fluid p-2" alt="${item.nombre}">
                    </div>
                </div>
                <div class="col-md-5 col-9">
                    <h5 class="fw-bold mb-1">${item.nombre}</h5>
                    <p class="text-muted small mb-2">Equipo profesional DiveMaster</p>
                    <p class="text-primary fw-bold mb-0">$${item.precio.toFixed(2)}</p>
                </div>
                <div class="col-md-3 col-6">
                    <div class="input-group input-group-sm" style="max-width: 120px;">
                        <button class="btn btn-outline-secondary" type="button" onclick="updateQuantity('${item.id}', -1)">-</button>
                        <input type="text" class="form-control text-center" value="${item.cantidad}" readonly>
                        <button class="btn btn-outline-secondary" type="button" onclick="updateQuantity('${item.id}', 1)">+</button>
                    </div>
                </div>
                <div class="col-md-2 col-6 text-end">
                    <h5 class="fw-bold text-dark-blue">$${(item.precio * item.cantidad).toFixed(2)}</h5>
                    <button class="btn btn-link text-danger p-0" onclick="removeItem('${item.id}')">
                        <i class="fas fa-trash"></i> Eliminar
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    calcularResumen();
}

function updateQuantity(id, change) {
    const index = carrito.findIndex(item => item.id === id);
    if (index !== -1) {
        carrito[index].cantidad += change;
        if (carrito[index].cantidad <= 0) {
            removeItem(id);
        } else {
            saveAndRefresh();
        }
    }
}

function removeItem(id) {
    carrito = carrito.filter(item => item.id !== id);
    saveAndRefresh();
}

function saveAndRefresh() {
    localStorage.setItem('carrito-deportes', JSON.stringify(carrito));
    renderizarCarrito();
}

function calcularResumen() {
    const subtotal = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    const shipping = subtotal > 0 ? 15.00 : 0;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    document.getElementById('subtotal').innerText = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').innerText = `$${shipping.toFixed(2)}`;
    document.getElementById('tax').innerText = `$${tax.toFixed(2)}`;
    document.getElementById('total-compra').innerText = `$${total.toFixed(2)}`;
}

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', renderizarCarrito);
