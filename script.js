import { obtenerProductos } from './js/api.js';
import { guardarCarrito, cargarCarrito } from './js/storage.js'

// Estado inicial del carrito cargado desde localStorage
let carrito = cargarCarrito();

// Referencias al DOM
const contenedorProductos = document.getElementById('contenedor-productos');
const listaCarrito = document.getElementById('lista-carrito');
const totalCarrito = document.getElementById('total-carrito');
const contadorCarrito = document.getElementById('contador-carrito');
const btnVaciar = document.getElementById('btn-vaciar');
const btnComprar = document.getElementById('btn-comprar');
const formulario = document.querySelector('form');

// Referencias para abrir y cerrar el panel lateral
const panelCarrito = document.getElementById('panel-carrito');
const btnAbrirCarrito = document.getElementById('btn-abrir-carrito');
const btnCerrarCarrito = document.getElementById('btn-cerrar-carrito');

btnAbrirCarrito.addEventListener('click', (e) => {
    e.preventDefault();
    panelCarrito.classList.add('activo');
});

btnCerrarCarrito.addEventListener('click', () => {
    panelCarrito.classList.remove('activo');
});
// Renderizar productos desde la API al DOM.
async function iniciarTienda() {
    const productos = await obtenerProductos();
    
    contenedorProductos.innerHTML = ''; // Limpiamos el contenedor

    productos.forEach((producto) => {
        const tarjeta = document.createElement('div');
        tarjeta.classList.add('tarjeta');
        
        tarjeta.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.alt}" class="imagen-servicio">
            <h3>${producto.titulo}</h3>
            <p class="precio-producto">$${producto.precio}</p>
            <button type="button" class="btn-agregar" data-id="${producto.id}">Agregar al Pedido</button>
        `;

        // Evento para agregar al carrito
        const botonAgregar = tarjeta.querySelector('.btn-agregar');
        botonAgregar.addEventListener('click', () => agregarAlCarrito(producto));

        contenedorProductos.appendChild(tarjeta);
    });

    actualizarVistaCarrito();
}

//Logica Carrito Dinamico
const modalProductos = document.getElementById('modal-productos');
const btnAbrirProductos = document.getElementById('btn-abrir-productos');
const btnCerrarProductos = document.getElementById('btn-cerrar-productos');

if (btnAbrirProductos && modalProductos) {
    btnAbrirProductos.addEventListener('click', (e) => {
    e.preventDefault();
    modalProductos.classList.add('activo');
});
}

if (btnCerrarProductos && modalProductos) {
    btnCerrarProductos.addEventListener('click', () => {
    modalProductos.classList.remove('activo');
});
}

function agregarAlCarrito(producto) {
    panelCarrito.classList.add('activo');
    const itemExistente = carrito.find((item) => item.id === producto.id);

    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }

    guardarCarrito(carrito);
    actualizarVistaCarrito();
}

function cambiarCantidad(id, cambio) {
    const item = carrito.find((prod) => prod.id === id);
    if (!item) return;

    item.cantidad += cambio;

    if (item.cantidad <= 0) {
        eliminarProducto(id);
    } else {
        guardarCarrito(carrito);
        actualizarVistaCarrito();
    }
}

function eliminarProducto(id) {
    carrito = carrito.filter((item) => item.id !== id);
    guardarCarrito(carrito);
    actualizarVistaCarrito();
}

function actualizarVistaCarrito() {
    listaCarrito.innerHTML = '';
    let total = 0;
    let cantidadTotal = 0;

    if (carrito.length === 0) {
        listaCarrito.innerHTML = '<p>Tu carrito está vacío. ¡Agrega algo rico del menú!</p>';
    } else {
        carrito.forEach((item) => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;
            cantidadTotal += item.cantidad;

            const fila = document.createElement('div');
            fila.classList.add('item-carrito');
            fila.innerHTML = `
                <span><strong>${item.titulo}</strong> ($${item.precio} c/u)</span>
                <div class="controles-cantidad">
                    <button type="button" class="btn-restar" aria-label="Restar cantidad">-</button>
                    <span>${item.cantidad}</span>
                    <button type="button" class="btn-sumar" aria-label="Sumar cantidad">+</button>
                    <button type="button" class="btn-eliminar" aria-label="Eliminar producto">🗑️</button>
                </div>
            `;

            // Eventos para editar cantidades o eliminar (Punto 8)
            fila.querySelector('.btn-restar').addEventListener('click', () => cambiarCantidad(item.id, -1));
            fila.querySelector('.btn-sumar').addEventListener('click', () => cambiarCantidad(item.id, 1));
            fila.querySelector('.btn-eliminar').addEventListener('click', () => eliminarProducto(item.id));

            listaCarrito.appendChild(fila);
        });
    }

    totalCarrito.textContent = total;
    contadorCarrito.textContent = cantidadTotal;
}

//Evento vaciar y simular compra
btnVaciar.addEventListener('click', () => {
    carrito = [];
    guardarCarrito(carrito);
    actualizarVistaCarrito();
});

btnComprar.addEventListener('click', () => {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío. Agrega al menos un producto antes de finalizar.');
        return;
    }
    alert('¡Gracias por tu pedido! Tu compra ha sido simulada con éxito y ya la estamos preparando.');
    carrito = [];
    guardarCarrito(carrito);
    actualizarVistaCarrito();
});

// Validacion Formulario con Javascript
if (formulario) {
    formulario.addEventListener('submit', (evento) => {
        const nombre = formulario.querySelector('input[name="nombre"]').value.trim();
        const correo = formulario.querySelector('input[name="correo"]').value.trim();

        if (nombre === '' || !correo.includes('@')) {
            evento.preventDefault();
            alert('Por favor, completa tu nombre y un correo electrónico válido.');
        }
    });
}

// Arrancar la aplicación
iniciarTienda();