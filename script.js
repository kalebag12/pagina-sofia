document.addEventListener("DOMContentLoaded", function() {
    console.log("Página de RELS B cargada correctamente");

    const enlaces = document.querySelectorAll("nav a");

    enlaces.forEach(function(enlace) {
        enlace.addEventListener("click", function() {
            console.log("Visitando: " + enlace.textContent);
        });
    });
});