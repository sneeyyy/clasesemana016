<?php
// /------ SIMULACIÓN: este archivo NO se conecta a ninguna base de datos ------/
// Solo muestra el mensaje de "enviado" y te lleva al inicio.

function aviso($mensaje, $destino) {
    echo "<script>alert(" . json_encode($mensaje, JSON_UNESCAPED_UNICODE) . "); window.location.href='" . $destino . "';</script>";
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // /------ CAMBIAR: aquí puedes cambiar el mensaje que sale y la página a la que te lleva ------/
    aviso("Datos enviados correctamente", "index.html");
} else {
    header("Location: contacto.html");
}
