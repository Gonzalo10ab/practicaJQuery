document.addEventListener("DOMContentLoaded", function () {

    let estado = "inicio";
    let tiempoInicio = 0;
    let temporizador = null;

    const pantalla = document.getElementById("pantalla");
    const mensaje = document.getElementById("mensaje");
    const submensaje = document.getElementById("submensaje");

    pantalla.addEventListener("click", function () {

        if (estado === "inicio") {
            estado = "esperando";
            mensaje.textContent = "Prepárate...";
            submensaje.textContent = "Espera a que la pantalla se ponga roja";
            pantalla.style.backgroundColor = "#2b6cb0";

            const espera = Math.floor(Math.random() * 3000) + 2000;

            temporizador = setTimeout(function () {
                estado = "reaccion";
                tiempoInicio = Date.now();
                pantalla.style.backgroundColor = "#c53030";
                mensaje.textContent = "¡AHORA!";
                submensaje.textContent = "Haz clic lo más rápido posible";
            }, espera);
        }

        else if (estado === "esperando") {
            clearTimeout(temporizador);
            estado = "error";
            pantalla.style.backgroundColor = "#555";
            mensaje.textContent = "Demasiado pronto";
            submensaje.textContent = "Haz clic para intentarlo otra vez";
        }

        else if (estado === "reaccion") {
            const resultado = Date.now() - tiempoInicio;
            estado = "resultado";
            pantalla.style.backgroundColor = "#2f855a";
            mensaje.textContent = resultado + " ms";
            submensaje.textContent = resultado > 300 ? "Tienes los reflejos de Luca Zidane en el Madrid" : "Bien hecho";
        }

        else {
            estado = "inicio";
            pantalla.style.backgroundColor = "#2b6cb0";
            mensaje.textContent = "Haz clic para empezar";
            submensaje.textContent = "";
        }

    });

});
