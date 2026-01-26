/* navbar*/
document.addEventListener('DOMContentLoaded', function() {
    cargarComponentes();
});

function cargarComponentes() {
    cargarHTML('nav-placeholder', 'nav.html');
    cargarHTML('product-placeholder', 'productos.html');
    cargarHTML('footer-placeholder', 'footer.html');
}

function cargarHTML(placeholderId, archivoHTML) {
    try {
        const placeholder = document.getElementById(placeholderId);
        
        if (!placeholder) {
            console.warn('No se encontró el placeholder: ' + placeholderId);
            return;
        }
        
        fetch(archivoHTML)
            .then(function(response) {
                if (!response.ok) {
                    throw new Error('Error al cargar ' + archivoHTML);
                }
                return response.text();
            })
            .then(function(html) {
                placeholder.innerHTML = html;
                console.log(archivoHTML + ' cargado correctamente');

                if (archivoHTML === 'nav.html') {
                    inicializarNavbar();
                }
            })
            .catch(function(error) {
                console.error('Error:', error);
            });
    } catch (error) {
        console.error('Error en cargarHTML:', error);
    }
}