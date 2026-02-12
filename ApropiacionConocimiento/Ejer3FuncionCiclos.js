// Ejercicio 3 – Función con ciclos
// • Crea una función llamada contarHasta que reciba un número y, utilizando un ciclo,
// imprima todos los números desde 1 hasta el valor recibido.
// • Convierte luego esta función a función flecha.

// Se importa prompt-sync para leer entrada del usuario desde consola
import promptSync from 'prompt-sync';
const prompt = promptSync({sigint: true});

// Se define función tradicional que recibe número e imprime secuencia
function contarHasta(num){
    // Se recorre desde 1 hasta el número ingresado
    for (let i = 1; i <= num; i++) {
        // Se imprime cada número de la secuencia
        console.log(i);
    }
}
// Se solicita número al usuario y se convierte a entero
let numero= parseInt(prompt("Ingrese hasta que numero se imprimira: "));
// Se valida que el valor ingresado sea un número válido
if (!isNaN(numero)) {
    // Se llama función con el número ingresado
    contarHasta(numero);
} else {
    // Se muestra mensaje de error si entrada no es válida
    console.log("Por favor, ingresa un número válido.");
}

// Funcion flecha
// Se define misma función pero con sintaxis de función flecha
const contarHastaFlecha=(num)=>{
    // Se recorre desde 1 hasta el número ingresado
    for (let i = 1; i <= num; i++) {
        // Se imprime cada número de la secuencia
        console.log(i);
    }
}
// Se valida que el valor ingresado sea un número válido
if (!isNaN(numero)) {
    // Se llama función flecha con el número ingresado
    console.log("Funcion flecha: ");
    contarHastaFlecha(numero);
} else {
    // Se muestra mensaje de error si entrada no es válida
    console.log("Por favor, ingresa un número válido.");
}