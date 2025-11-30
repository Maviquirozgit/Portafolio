
// 1. Array de productos.
// 2. Función para renderizar dinámicamente las Cards de Bootstrap.
// 3. Funciones para manejar el contador del carrito (localStorage).

// NO SE USA JQUERY. Todo es JavaScript Vainilla (básico y nativo).

// ===============================================
// 1. DATA DE PRODUCTOS (ARRAY/OBJETOS JS BÁSICO)
// Array estático de objetos para renderizar las tarjetas de producto.
// Contiene 10 productos.
// ===============================================
const products = [
    { id: 1, name: "Uniforme Deportivo Modelo A", school: "Colegio San Ignacio", price: "25.990 CLP", image: "https://placehold.co/600x400/003d6d/ffffff?text=Uniforme+A" },
    { id: 2, name: "Uniforme Formal Clásico", school: "Colegio Santa María", price: "39.990 CLP", image: "https://placehold.co/600x400/7a0d0d/ffffff?text=Uniforme+B" },
    { id: 3, name: "Jumper Escolar Standard", school: "Modelo Genérico", price: "32.500 CLP", image: "https://placehold.co/600x400/004c4c/ffffff?text=Jumper" },
    { id: 4, name: "Pantalón Gris de Paño", school: "Colegio San Ignacio", price: "18.990 CLP", image: "https://placehold.co/600x400/6d6d00/ffffff?text=Pantalón" },
    { id: 5, name: "Camisa Blanca Unisex", school: "Modelo Básico", price: "12.990 CLP", image: "https://placehold.co/600x400/cccccc/000000?text=Camisa" },
    { id: 6, name: "Chaqueta Deportiva Polar", school: "Colegio San Ignacio", price: "28.500 CLP", image: "https://placehold.co/600x400/343a40/ffffff?text=Chaqueta" },
    { id: 7, name: "Falda Cuadros Escoceses", school: "Colegio Inglés", price: "22.000 CLP", image: "https://placehold.co/600x400/4CAF50/ffffff?text=Falda" },
    { id: 8, name: "Jersey Lana Azul Marino", school: "Modelo Básico", price: "19.500 CLP", image: "https://placehold.co/600x400/2196F3/ffffff?text=Jersey" },
    { id: 9, name: "Zapatos Escolares Negros", school: "Modelo Genérico", price: "35.000 CLP", image: "https://placehold.co/600x400/000000/ffffff?text=Zapatos" },
    { id: 10, name: "Calcetines Grises Pack x3", school: "Modelo Básico", price: "5.990 CLP", image: "https://placehold.co/600x400/9E9E9E/000000?text=Calcetines" }
];


// ===============================================
// 2. FUNCIONALIDAD DE RENDERIZADO (MANIPULACIÓN DEL DOM)
// ===============================================
/**
 * Genera el HTML de las tarjetas de producto y las inyecta en el contenedor.
 * Utiliza Template Literals (JS) para generar las estructuras HTML con clases de Bootstrap (Card).
 */
function renderProducts() {
    
    // querySelector para obtener el elemento contenedor por ID
    const container = document.getElementById('catalogo-primaria');
    // Si no estamos en index.html, la función termina
    if (!container) return; 

    let htmlContent = '';
    // Itera sobre el array 'products', generando un card (columna) por cada objeto.
    products.forEach(product => {
        // Estructura de Card de Bootstrap generada en JS
        htmlContent += `
            <article class="col">
                <div class="card h-100 shadow-sm rounded-lg product-card" data-product-id="${product.id}">
                    <img src="${product.image}" class="card-img-top rounded-t-lg" alt="${product.name}" onerror="this.onerror=null;this.src='https://placehold.co/600x400/808080/ffffff?text=No+Image';">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title fw-bold text-truncate">${product.name}</h5>
                        <p class="card-text text-muted">${product.school}</p>
                        <div class="mt-auto">
                            <p class="h4 text-danger fw-bolder mb-3">${product.price}</p>
                            <!-- Enlace a la página de detalle, pasando el ID del producto -->
                            <a href="productosUdor.html?id=${product.id}" class="btn btn-primary w-100">Ver Producto</a>
                        </div>
                    </div>
                </div>
            </article>
        `;
    });
    
    // Inyecta todo el HTML de una vez para mejor rendimiento
    container.innerHTML = htmlContent;
}


// ===============================================
// 3. FUNCIONALIDAD DEL CARRITO Y VALIDACIÓN
// ===============================================

/**
 * Función para actualizar el contador del carrito en el Navbar.
 * Utiliza localStorage (almacenamiento web del navegador) para persistir el valor.
 */
function updateCartCounter(count) {
    // querySelectorAll para seleccionar todos los elementos con el ID (en index.html y producto.html)
    const counterElements = document.querySelectorAll('#cart-counter');
    counterElements.forEach(element => {
        element.textContent = count;
    });
    // Guarda el nuevo valor en localStorage
    localStorage.setItem('cartCount', count);
}

/**
 * Función que maneja el EVENTO de envío del formulario (submit) en producto.html.
 * @param {Event} event - El evento de envío del formulario.
 */
function handleAddToCart(event) {
    event.preventDefault(); // Detiene el envío normal del formulario

    // querySelector para obtener los campos del formulario
    const sizeSelect = document.getElementById('product-size');
    const quantityInput = document.getElementById('product-quantity');
    
    // VALIDACIÓN BÁSICA:
    if (sizeSelect.value === "") {
        // Utiliza la clase is-invalid de Bootstrap para el feedback visual
        sizeSelect.classList.add('is-invalid');
        showCustomAlert("Error de Talla", "Por favor, selecciona una talla antes de añadir el producto al carrito.", "danger");
        return; 
    } else {
        sizeSelect.classList.remove('is-invalid');
    }

    // SIMULACIÓN DE ADICIÓN y actualización de localStorage
    let cartCount = parseInt(localStorage.getItem('cartCount')) || 0;
    const quantity = parseInt(quantityInput.value) || 1;
    
    // Aumenta el contador y lo actualiza en el UI y localStorage
    cartCount += quantity;
    updateCartCounter(cartCount);

    // Muestra un mensaje de éxito con un Toast (componente simulado con clases de Bootstrap)
    showCustomAlert("¡Agregado!", `Se agregaron ${quantity} unidad(es) (Talla: ${sizeSelect.value}) al carrito. Tienes ${cartCount} ítems en total.`, "success");

    sizeSelect.value = "";
    quantityInput.value = "1";
}


// ===============================================
// 4. INICIALIZACIÓN (MANEJO DE EVENTOS)
// Se ejecuta cuando el DOM (HTML) está completamente cargado
// ===============================================
document.addEventListener('DOMContentLoaded', () => {
    // Inicializa el contador del carrito al cargar la página
    let cartCount = parseInt(localStorage.getItem('cartCount')) || 0;
    updateCartCounter(cartCount);
    
    // Llama a la función de renderizado para llenar el catálogo en index.html
    renderProducts();

    // Asigna el LISTENER DE EVENTO 'submit' al formulario en la página de detalle
    const addToCartForm = document.getElementById('add-to-cart-form');
    if (addToCartForm) {
        // addEventListener: Manejo de eventos nativo de JS
        addToCartForm.addEventListener('submit', handleAddToCart);
    }
});


/**
 * Función genérica para mostrar un mensaje de notificación (simula un Toast/Modal de Bootstrap).
 * Utiliza la funcionalidad de cierre del Toast de Bootstrap 5 con `bootstrap.Alert.getOrCreateInstance()`.
 */
function showCustomAlert(title, message, type) {
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        // Creación y adición del contenedor (manipulación del DOM)
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 2000;';
        document.body.appendChild(toastContainer);
    }

    // Estructura HTML del Toast utilizando clases de utilidad de Bootstrap: alert, fade, show, shadow-lg
    const toastHtml = `
        <div class="alert alert-${type} alert-dismissible fade show shadow-lg mb-3" role="alert" style="max-width: 300px;">
            <h5 class="alert-heading">${title}</h5>
            <p class="mb-0">${message}</p>
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;

    // Añadir el Toast al contenedor
    toastContainer.insertAdjacentHTML('beforeend', toastHtml);
    const newAlert = toastContainer.lastElementChild;

    // Eliminar el toast después de 5 segundos
    setTimeout(() => {
        // Uso de la funcionalidad JS de Bootstrap para cerrar el Toast
        const bsAlert = bootstrap.Alert.getOrCreateInstance(newAlert);
        bsAlert.close();
    }, 5000);
}