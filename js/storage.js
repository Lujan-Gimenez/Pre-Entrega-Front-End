export function guardarCarrito(carrito) {
    localStorage.setItem('carritoCafeteria', JSON.stringify(carrito));
}

// Recupera el carrito guardado (o devuelve un array vacío si es la primera vez)
export function cargarCarrito() {
    const carritoGuardado = localStorage.getItem('carritoCafeteria');
    return carritoGuardado ? JSON.parse(carritoGuardado) : [];
}