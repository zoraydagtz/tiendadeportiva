/* nav bar*/
function inicializarNavbar() {
    try {
        inicializarEfectoScroll();
        inicializarScrollSuave();
        inicializarLinkActivo();
        console.log('Navbar de Oceanify inicializado correctamente');
    } catch (error) {
        console.error('Error al inicializar navbar:', error);
    }
}

function inicializarEfectoScroll() {
    const navbar = document.querySelector('.navbar');
    
    if (!navbar) {
        console.warn('No se encontró el navbar');
        return;
    }
    
    function verificarScroll() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', verificarScroll);
    
    verificarScroll();
}

function inicializarScrollSuave() {
    const linksNavegacion = document.querySelectorAll('.nav-link[href^="#"]');
    
    linksNavegacion.forEach(function(link) {
        link.addEventListener('click', function(evento) {
            evento.preventDefault();
            
            const destino = this.getAttribute('href');
            const seccionDestino = document.querySelector(destino);
            
            if (seccionDestino) {
                const navbarAltura = document.querySelector('.navbar').offsetHeight;
                const posicionDestino = seccionDestino.offsetTop - navbarAltura;
                
                window.scrollTo({
                    top: posicionDestino,
                    behavior: 'smooth'
                });

                cerrarMenuMovil();
            }
        });
    });
}

function cerrarMenuMovil() {
    try {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        const navbarToggler = document.querySelector('.navbar-toggler');
        
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            navbarToggler.click();
        }
    } catch (error) {
        console.error('Error al cerrar menú móvil:', error);
    }
}


function inicializarLinkActivo() {
    const secciones = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function actualizarLinkActivo() {
        const scrollPos = window.scrollY + 150;
        
        secciones.forEach(function(seccion) {
            const seccionTop = seccion.offsetTop;
            const seccionAltura = seccion.offsetHeight;
            const seccionId = seccion.getAttribute('id');
            
            if (scrollPos >= seccionTop && scrollPos < seccionTop + seccionAltura) {
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                });

                const linkActivo = document.querySelector('.nav-link[href="#' + seccionId + '"]');
                if (linkActivo) {
                    linkActivo.classList.add('active');
                }
            }
        });
    }
    
    window.addEventListener('scroll', actualizarLinkActivo);
    
    actualizarLinkActivo();
}
function actualizarContadorNavbar(cantidad) {
    try {
        const contador = document.getElementById('carrito-contador');
        
        if (contador) {
            contador.textContent = cantidad;
            
            contador.classList.add('bounce');
            setTimeout(function() {
                contador.classList.remove('bounce');
            }, 500);
        }
    } catch (error) {
        console.error('Error al actualizar contador:', error);
    }
}
/* fin bar*/