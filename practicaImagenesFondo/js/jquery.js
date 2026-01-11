$(document).ready(function () {

    const imagenes = [
        "img/escudo.png",
        "img/messi.webp",
        "img/balon_oro.png",
        "img/queLeDenAlRealMadrid.png",
    ];

    function colorTextoContraste(hex) {
        const r = parseInt(hex.substr(1, 2), 16);
        const g = parseInt(hex.substr(3, 2), 16);
        const b = parseInt(hex.substr(5, 2), 16);

        const brillo = (r * 299 + g * 587 + b * 114) / 1000;
        return brillo > 150 ? "#000000" : "#ffffff";
    }

    function imagenAleatoria() {
        const pos = Math.floor(Math.random() * imagenes.length);
        return imagenes[pos];
    }

    function crearElemento(color) {
        const elemento = $(`
            <div class="elemento">
                <img src="${imagenAleatoria()}">
                <div class="botones">
                    <button class="cambiar">Cambiar</button>
                    <button class="borrar">Borrar</button>
                </div>
            </div>
        `);

        elemento.css("background-color", color);
        $("#contenedor").append(elemento);
    }

    $("#anadir").click(function () {
        const color = $("#color").val();
        crearElemento(color);
    });

    $("#cambiarColor").click(function () {
        const color = $("#color").val();
        const textoColor = colorTextoContraste(color);

        $(".elemento").css("background-color", color);
        $("body").css("background-color", color + "22");

        $(".texto").css("color", textoColor);
    });

    $("#reset").click(function () {
        $("#contenedor").empty();
        $("body").css("background-color", "#1c1c1c");
        $(".texto").css("color", "white");
    });

    $("#contenedor").on("click", ".borrar", function () {
        $(this).closest(".elemento").remove();
    });

    $("#contenedor").on("click", ".cambiar", function () {
        $(this).closest(".elemento").find("img")
            .attr("src", imagenAleatoria());
    });

});
