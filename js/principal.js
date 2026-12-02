$(function () {
    $("body").hide().fadeIn(800);

    /* Formulario de contacto: simula el envío (sin PHP ni base de datos) */
    $("form").on("submit", function (e) {
        e.preventDefault();
        /* /------ CAMBIAR: el mensaje que sale y la página a la que te lleva ------/ */
        alert("Datos enviados correctamente");
        window.location.href = "index.html";
    });

    /* Mostrar imagen de la galería */
    $(".img-galeria").click(function (a) {
        let img = a.target.src;
        let alt = a.target.alt;
        let modelo = '<div class="modelo"><div class="cerrar">X</div><img src="' + img + '" alt="' + alt + '" class="img-modelo"></div>';
        $("body").append(modelo);
    });
    /* Botón cerrar o clic fuera de la imagen */
    $(document).on("click", ".modelo", function (e) {
        if (!$(e.target).is(".img-modelo")) { $(".modelo").remove(); }
    });
    /* Tecla Escape */
    $(document).on("keyup", function (e) {
        if (e.which == 27) { $(".modelo").remove(); }
    });
});
