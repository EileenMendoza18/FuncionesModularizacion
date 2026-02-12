// Ejercicio 5 – Desafío de aplicación
// • Diseña un algoritmo que permita determinar si un número es primo, usando
// modularización.
// • Divide la solución en varias funciones (por ejemplo: una para validar el número, otra
// para contar divisores y otra para mostrar el resultado final).
// • Aplica buenas prácticas de nombrado y claridad en el código.

// Se importa prompt-sync para leer entrada del usuario desde consola
import promptSync from 'prompt-sync';
const prompt = promptSync({sigint: true});

// Se define función que valida si número es mayor que 1
function validarNumero(num){
    return num > 1;
}
// Se define función que determina si un número es primo
function determinarPrimo(num){
    // Se verifica caso especial: 2 es primo
    if (num === 2) return true;
    // Se itera desde 2 hasta raíz cuadrada del número
    for(let i=2; i<=Math.sqrt(num); i++){
        // Se verifica si número es divisible por i
        if(num%2===0){
            // Se retorna falso si encuentra divisor
            return false;
        }
    }
    // Se retorna verdadero si no encuentra divisores
    return true;

}
// Se define función que muestra resultado según si es primo o no
function mostrarResultado(primo,num){
    // Se evalúa si número es primo
    if (primo) {
        console.log(`El número ${num} es primo`);
    } else {
        console.log(`El número ${num} no es primo`);
    }
}
// Se solicita número al usuario y se convierte a entero
let numero=parseInt(prompt("Ingrese el numero: "));
// Se valida que número sea mayor que 1
if (validarNumero(numero)) {
    // Se determina si número es primo y se guarda resultado
    let resultado = determinarPrimo(numero);
// Se muestra resultado final al usuario
    mostrarResultado(resultado, numero);
} else {
    // Se muestra mensaje de error si número no es válido
    console.log("El número debe ser un entero mayor que 1.");
}
