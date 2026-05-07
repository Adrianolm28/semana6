/* menu.js
Carga el archivo menu.html dentro del contenedor con id="menu-container". */
document.addEventListener("DOMContentLoaded", () => {
    const contenedorMenu = document.getElementById("menu-container");
    if (contenedorMenu) {
        // Buscamos dentro de la carpeta 'includes' como muestra tu imagen
        fetch("includes/menu.html") 
            .then(respuesta => {
                if (!respuesta.ok) throw new Error("Error al cargar");
                return respuesta.text();
            })
            .then(html => {
                contenedorMenu.innerHTML = html;
            })
            .catch(error => {
                contenedorMenu.innerHTML = "<p>No se pudo cargar el menú.</p>";
                console.error("Error al cargar el menú:", error);
            });
    }
});