$(document).ready(function () {

    let estado = "inicio";
    let tiempoInicio = 0;
    let temporizador = null;

    $("#pantalla").click(function () {

        if (estado === "inicio") {
            estado = "esperando";
            $("#mensaje").text("Prepárate...");
            $("#submensaje").text("Espera a que la pantalla se ponga roja");
            $("#pantalla").css("background-color", "#2b6cb0");

            const espera = Math.floor(Math.random() * 3000) + 2000;

            temporizador = setTimeout(function () {
                estado = "reaccion";
                tiempoInicio = Date.now();
                $("#pantalla").css("background-color", "#c53030");
                $("#mensaje").text("¡AHORA!");
                $("#submensaje").text("Haz clic lo más rápido posible");
            }, espera);
        }

        else if (estado === "esperando") {
            clearTimeout(temporizador);
            estado = "error";
            $("#pantalla").addClass("error");
            $("#pantalla").css("background-color", "#555");
            $("#mensaje").text("Demasiado pronto");
            $("#submensaje").text("Haz clic para intentarlo otra vez");
        }

        else if (estado === "reaccion") {
            const tiempoFinal = Date.now();
            const resultado = tiempoFinal - tiempoInicio;

            estado = "resultado";
            $("#pantalla").css("background-color", "#2f855a");
            $("#mensaje").text(resultado + " ms");
            $("#submensaje").text(resultado > 300 ? "Tienes los reflejos de Luca Zidane en el Madrid" : "Bien hecho");

        }
        else {
            estado = "inicio";
            $("#pantalla").css("background-color", "#2b6cb0");
            $("#mensaje").text("Haz clic para empezar");
            $("#submensaje").text("");
        }

    });

});
