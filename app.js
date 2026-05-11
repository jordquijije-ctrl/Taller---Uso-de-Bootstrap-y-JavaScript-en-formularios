// 1. Capturar formulario y elementos clave
const formulario = document.getElementById('formulario');
const tabla = document.getElementById('tablaSolicitudes');
const contador = document.getElementById('contador');

// 2. Evento submit para agregar registros
formulario.addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que la página se recargue al enviar

    // 3. Obtener los valores de los inputs
    const cedula = document.getElementById('cedula').value;
    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const fechaInicio = document.getElementById('fechaInicio').value;
    const fechaFin = document.getElementById('fechaFin').value;

    // 4. Crear fila dinámica
    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>${cedula}</td>
        <td>${nombre}</td>
        <td>${apellido}</td>
        <td>${fechaInicio}</td>
        <td>${fechaFin}</td>
        <td><button class="btn btn-sm btn-danger eliminar">Eliminar</button></td>
    `;

    // 5. Insertar la nueva fila en la tabla
    tabla.appendChild(fila);

    // 6. Actualizar contador y reiniciar el formulario
    actualizarContador();
    formulario.reset();
});

// 7. Evento click en la tabla para eliminar registros específicos
tabla.addEventListener('click', function(event) {
    // Verifica si el clic fue en un botón con la clase 'eliminar'
    if (event.target.classList.contains('eliminar')) {
        // Busca la fila ('tr') más cercana al botón y la elimina
        event.target.closest('tr').remove();
        actualizarContador(); // Actualiza el contador después de borrar
    }
});

// 8. Función para contar los registros actuales en la tabla
function actualizarContador() {
    // Cuenta cuántos elementos 'tr' hay dentro del cuerpo de la tabla
    contador.textContent = tabla.querySelectorAll('tr').length;
}