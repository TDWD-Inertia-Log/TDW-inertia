
document.addEventListener("DOMContentLoaded", function () {

    const navbarContainer = document.getElementById("navbar-container");

    if (!navbarContainer) {
        return;
    }

    fetch("componentes/navbar.html")
        .then(response => {

            if (!response.ok) {
                throw new Error("No se pudo cargar la barra de navegación.");
            }

            return response.text();

        })
        .then(html => {

            navbarContainer.innerHTML = html;

        })
        .catch(error => {

            console.error("Error al cargar el menú:", error);

        });

});
