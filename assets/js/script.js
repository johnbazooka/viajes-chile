/* Prueba "Viajes Chile" — Módulo 2 FrontEnd. Desarrollado por Víctor Pino Alonso. */

/* $(function) es el shorthand de $(document).ready(). Ejecuta el código cuando el DOM está cargado. */
$(function () {

    /* Activo todos los tooltips de Bootstrap 5 (requieren inicialización manual). */
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    /* Smooth scroll: al hacer click en un link del navbar, desplazo suavemente a la sección correspondiente descontando la altura de la navbar fija. */
    $(".nav-link").on("click", function (event) {
        event.preventDefault();
        var seccion = $(this).attr("href");
        $("html").animate({
            scrollTop: $(seccion).offset().top - 56
        }, 800);
    });

});
