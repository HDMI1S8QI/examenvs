// 1. Datos simulados de los productos de joyería
const productos = [
    { id: 1, nombre: "Anillo Aurelia Oro", precio: 250, img: "images/unnamed.png" },
    { id: 2, nombre: "Collar Eternidad Rosé", precio: 420, img: "images/images (2).jfif" },
    { id: 3, nombre: "Pendientes Diamante Minimal", precio: 180, img: "images/images.jfif" },
    { id: 4, nombre: "Brazalete Rígido Dorado", precio: 310, img: "images/images (1).jfif" }
];

// 2. Estado del carrito de compras
let carrito = [];

// 3. Selectores del DOM
const productsContainer = document.getElementById("products-container");
const cartIcon = document.getElementById("cart-icon");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("close-cart");
const cartItemsList = document.getElementById("cart-items-list");
const cartCount = document.getElementById("cart-count");
const cartTotalPrice = document.getElementById("cart-total-price");
const checkoutBtn = document.getElementById("checkout-btn");

// 4. Renderizar productos en el catálogo al cargar la página
function cargarProductos() {
    productos.forEach(producto => {
        const card = document.createElement("div");
        card.classList.add("product-card");
        
        card.innerHTML = `
            <img src="${producto.img}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p class="price">$${producto.precio}</p>
            <button class="btn-add" data-id="${producto.id}">Agregar al Carrito</button>
        `;
        
        productsContainer.appendChild(card);
    });
}

// 5. Función para agregar un producto al carrito
function agregarAlCarrito(id) {
    const productoSeleccionado = productos.find(p => p.id === id);
    carrito.push(productoSeleccionado);
    actualizarInterfazCarrito();
}

// 6. Manipular el DOM para refrescar contadores, listas y totales
function actualizarInterfazCarrito() {
    // Actualizar contador del header
    cartCount.innerText = carrito.length;
    
    // Limpiar lista visual interna de la ventana modal
    cartItemsList.innerHTML = "";
    
    let total = 0;
    
    // Inyectar elementos dinámicos por cada compra
    carrito.forEach((item, index) => {
        total += item.price;
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${item.nombre}</span>
            <span>$${item.precio} <button class="delete-item" data-index="${index}" style="background:none; border:none; color:red; cursor:pointer; margin-left:10px;">✕</button></span>
        `;
        cartItemsList.appendChild(li);
    });
    
    // Actualizar precio total
    cartTotalPrice.innerText = total;
}

// 7. Event Listeners (Controladores de Eventos del DOM)

// Escuchar clicks para agregar productos
productsContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-add")) {
        const id = parseInt(e.target.getAttribute("data-id"));
        agregarAlCarrito(id);
    }
});

// Eliminar un producto específico desde la modal
cartItemsList.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-item")) {
        const indexAEliminar = parseInt(e.target.getAttribute("data-index"));
        carrito.splice(indexAEliminar, 1); // Quita el elemento del array
        actualizarInterfazCarrito();
    }
});

// Abrir y cerrar ventana modal
cartIcon.addEventListener("click", () => cartModal.style.display = "flex");
closeCart.addEventListener("click", () => cartModal.style.display = "none");
window.addEventListener("click", (e) => { if (e.target === cartModal) cartModal.style.display = "none"; });

// Simular el botón final de pago
checkoutBtn.addEventListener("click", () => {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
    } else {
        alert("¡Gracias por tu compra en AURELIA!");
        carrito = [];
        actualizarInterfazCarrito();
        cartModal.style.display = "none";
    }
});

// Inicializar la tienda
cargarProductos();
