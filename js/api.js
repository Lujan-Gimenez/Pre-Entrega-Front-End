export async function obtenerProductos() {
    try {
        const respuesta = await fetch('./productos.json');
        if (!respuesta.ok) {
            throw new Error('No se pudo cargar el menú de productos');
        }
        const datos = await respuesta.json();
        return datos;
    } catch (error) {
        console.error('Error al consumir la API:', error);
        return [];
    }
}