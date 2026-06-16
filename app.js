async function cargarProductos() {
    const respuesta = await fetch("http://localhost:8080/productos");
    const productos = await respuesta.json();

    const tbody = document.querySelector("#tablaProductos tbody");
    tbody.innerHTML = "";
    productos.forEach(producto => {
        const fila = `
        <tr>
            <td>${producto.id}</td>
            <td>${producto.nombre}</td>
            <td>${producto.precio}</td>
            <td>${producto.stock}</td>
        </tr>
        `;
        tbody.innerHTML += fila;
    });
    
}