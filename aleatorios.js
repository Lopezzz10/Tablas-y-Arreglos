function numeroAleatorio() {
    return Math.floor(Math.random() * 100) + 1;
}

function generarAleatorios() {
    let aleatorios = [];

    let cantidad = recuperarInt("txtCantidad");

    if (isNaN(cantidad) || cantidad < 5 || cantidad > 20) {
        mostrarTexto("lblError", "Por favor ingresa un número entre 5 y 20.");
        return;
    }

    mostrarTexto("lblError", "");

    for (let i = 0; i < cantidad; i++) {
        console.log(i);

        let valor = numeroAleatorio();
        aleatorios.push(valor);
    }

    mostrarResultados(aleatorios);
}

function mostrarResultados(arregloNumeros) {
    let contenedor = document.getElementById("divResultados");

    let tabla = "<table border='1' cellpadding='8' cellspacing='0'>";
    tabla += "<thead><tr><th>Índice</th><th>Número Aleatorio</th></tr></thead>";
    tabla += "<tbody>";

    for (let i = 0; i < arregloNumeros.length; i++) {
        tabla += "<tr><td>" + i + "</td><td>" + arregloNumeros[i] + "</td></tr>";
    }

    tabla += "</tbody></table>";
    contenedor.innerHTML = tabla;
}