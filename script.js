
// Obtener los elementos del HTML
const entradaNumero = document.getElementById("numero");
const botonCalcular = document.getElementById("calcular");
const botonLimpiar = document.getElementById("limpiar");
const resultado = document.getElementById("resultado");

// Calcular factorial
botonCalcular.addEventListener("click", function() {

    // Obtener el valor ingresado
    let numero = Number(entradaNumero.value);

    // Validar el dato
    if (entradaNumero.value === "" || !Number.isInteger(numero) || numero < 0) {
        resultado.textContent = "Error: Ingresa un número entero positivo o cero.";
        return;
    }

    // Calcular factorial
    let factorial = 1;

    for (let i = 1; i <= numero; i++) {
        factorial = factorial * i;
    }

    // Mostrar resultado
    resultado.textContent = "El factorial de " + numero + " es: " + factorial;

});

// Limpiar los campos
botonLimpiar.addEventListener("click", function() {

    entradaNumero.value = "";
    resultado.textContent = "El resultado aparecerá aquí.";

});

