let distanciasRecorridas = [];
let costosPorTrayecto = [];

const convertirAMillas = (km) => km * 0.62;

function calcularPeajes(distancia) {
    if (distancia > 100) {
        return 20000;
    } else {
        return 10000;
    }
}

let cantidad = prompt("¿Cuántos trayectos registró el camión hoy?");
let n = parseInt(cantidad);

if (!isNaN(n)) {
    for (let i = 0; i < n; i++) {
        let km = parseFloat(prompt(`Ingrese la distancia en Km del trayecto #${i + 1}:`));
        if (!isNaN(km)) {
            distanciasRecorridas.push(km);
            costosPorTrayecto.push(calcularPeajes(km));
        }
    }

    function mostrarResultados() {
        let total = distanciasRecorridas.reduce((a, b) => a + b, 0);
        console.log("--- RESULTADOS ---");
        console.log("Lista completa de distancias:", distanciasRecorridas);
        console.log("Distancia total recorrida:", total, "km");
        if (distanciasRecorridas.length > 0) {
            let primeraMilla = convertirAMillas(distanciasRecorridas[0]);
            console.log("Primer trayecto en millas:", primeraMilla.toFixed(2));
        }
    }

    mostrarResultados();

    let respuesta = prompt("¿Desea corregir el último dato? (si/no)");
    if (respuesta && respuesta.toLowerCase() === "si") {
        distanciasRecorridas.pop();
        costosPorTrayecto.pop();

        let kmCorregido = parseFloat(prompt("Ingrese la distancia correcta (Km):"));
        if (!isNaN(kmCorregido)) {
            distanciasRecorridas.push(kmCorregido);
            costosPorTrayecto.push(calcularPeajes(kmCorregido));
            console.log("--- REGISTRO ACTUALIZADO ---");
            mostrarResultados();
        }
    }
}