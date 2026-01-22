const menu = [
    { id: 1, nombre: "Chicharrón de Chancho", precio: 25.00, img: "🍖" },
    { id: 2, nombre: "Lomo Saltado", precio: 22.00, img: "🍳" },
    { id: 3, nombre: "Papa Rellena", precio: 10.00, img: "🥔" },
    { id: 4, nombre: "Arroz con Pollo", precio: 18.00, img: "🍗" },
    { id: 5, nombre: "Ceviche", precio: 30.00, img: "🐟" }
];

let carrito = [];

// Cargar Menú
const container = document.getElementById('menu-container');
menu.forEach(item => {
    container.innerHTML += `
        <div class="menu-card bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
            <div class="flex items-center gap-4">
                <span class="text-3xl">${item.img}</span>
                <div>
                    <h4 class="font-bold text-gray-800">${item.nombre}</h4>
                    <p class="text-red-500 font-medium">S/ ${item.precio.toFixed(2)}</p>
                </div>
            </div>
            <button onclick="agregar(${item.id})" class="bg-gray-100 text-gray-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white">
                <i class="fa-solid fa-plus"></i>
            </button>
        </div>
    `;
});

function agregar(id) {
    const producto = menu.find(p => p.id === id);
    carrito.push(producto);
    actualizarCarrito();
}

function actualizarCarrito() {
    document.getElementById('cart-count').innerText = carrito.length;
    let total = carrito.reduce((sum, p) => sum + p.precio, 0);
    document.getElementById('total-precio').innerText = `S/ ${total.toFixed(2)}`;
}

function abrirCarrito() {
    const lista = document.getElementById('lista-carrito');
    lista.innerHTML = "";
    carrito.forEach((p, index) => {
        lista.innerHTML += `
            <div class="flex justify-between text-sm border-b pb-1">
                <span>${p.nombre}</span>
                <span class="font-bold">S/ ${p.precio}</span>
            </div>`;
    });
    document.getElementById('modal-carrito').classList.remove('hidden');
}

function cerrarCarrito() {
    document.getElementById('modal-carrito').classList.add('hidden');
}

function enviarPedido() {
    let numControlador = "51900000000"; // REEMPLAZAR con el número de su familiar
    let total = carrito.reduce((sum, p) => sum + p.precio, 0);
    let texto = `*Nuevo Pedido*%0A---%0A`;
    carrito.forEach(p => texto += `- ${p.nombre}%0A`);
    texto += `---%0A*Total: S/ ${total.toFixed(2)}*`;
    
    window.open(`https://wa.me/${numControlador}?text=${texto}`, '_blank');
}

// Lógica de acceso para el Controlador
function verificarControlador() {
    let codigo = prompt("Ingrese su código de registro (Número de Teléfono):");
    if(codigo === "987654321") { // Aquí ponga el número que usted defina como administrador
        alert("Bienvenido, Administrador. Redirigiendo al panel de pedidos...");
        // Aquí podría redirigir a una página que lea el Google Sheet
    } else {
        alert("Acceso denegado. Solo personal autorizado.");
    }
}