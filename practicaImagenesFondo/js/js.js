document.addEventListener("DOMContentLoaded", function () {

    const imagenes = [
        "img/escudo.png",
        "img/messi.webp",
        "img/balon_oro.png",
        "img/queLeDenAlRealMadrid.png"
    ];

    const contenedor = document.getElementById("contenedor");
    const inputColor = document.getElementById("color");
    const botonAnadir = document.getElementById("anadir");
    const botonCambiarColor = document.getElementById("cambiarColor");
    const botonReset = document.getElementById("reset");
    const textos = document.querySelectorAll(".texto");

    function colorTextoContraste(hex) {
        const r = parseInt(hex.substr(1, 2), 16);
        const g = parseInt(hex.substr(3, 2), 16);
        const b = parseInt(hex.substr(5, 2), 16);

        const brillo = (r * 299 + g * 587 + b * 114) / 1000;
        return brillo > 150 ? "#000000" : "#ffffff";
    }

    function imagenAleatoria() {
        return imagenes[Math.floor(Math.random() * imagenes.length)];
    }

    function crearElemento(color) {
        const div = document.createElement("div");
        div.classList.add("elemento");
        div.style.backgroundColor = color;

        const img = document.createElement("img");
        img.src = imagenAleatoria();

        const botones = document.createElement("div");
        botones.classList.add("botones");

        const btnCambiar = document.createElement("button");
        btnCambiar.textContent = "Cambiar";

        const btnBorrar = document.createElement("button");
        btnBorrar.textContent = "Borrar";

        btnCambiar.addEventListener("click", function () {
            img.src = imagenAleatoria();
        });

        btnBorrar.addEventListener("click", function () {
            div.remove();
        });

        botones.appendChild(btnCambiar);
        botones.appendChild(btnBorrar);
        div.appendChild(img);
        div.appendChild(botones);
        contenedor.appendChild(div);
    }

    botonAnadir.addEventListener("click", function () {
        crearElemento(inputColor.value);
    });

    botonCambiarColor.addEventListener("click", function () {
        const color = inputColor.value;
        const textoColor = colorTextoContraste(color);

        document.body.style.backgroundColor = color + "22";
        document.querySelectorAll(".elemento").forEach(el => {
            el.style.backgroundColor = color;
        });

        textos.forEach(t => t.style.color = textoColor);
    });

    botonReset.addEventListener("click", function () {
        contenedor.innerHTML = "";
        document.body.style.backgroundColor = "#1c1c1c";
        textos.forEach(t => t.style.color = "white");
    });

});
