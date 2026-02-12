// Reto 4 – Análisis de números
// Crea un programa que reciba un número entero y determine:
// • Si es par o impar.
// • Si es positivo o negativo.
// • Si es primo.
// Cada validación debe estar contenida en una función diferente, y el resultado final
// debe mostrarse mediante una función principal.

// Se importa prompt-sync para leer entrada del usuario desde consola
import promptSync from 'prompt-sync';
const prompt = promptSync({sigint: true});

// Se define función que determina si número es par o impar
function parImpar(num) {
    // Se verifica si residuo de división entre 2 es cero
    if(num%2==0){
        // Se retorna texto indicando que es par
        return "es par";
    }else{
        // Se retorna texto indicando que es impar
        return "es impar";
    }
}

// Se define función que determina si número es positivo o negativo
function positivoNegativo(num) {
    // Se verifica si número es mayor que cero
    if(num>0){
        // Se retorna texto indicando que es positivo
        return "es positivo"
    // Se verifica si número es menor que cero
    }if(num<0){
        // Se retorna texto indicando que es negativo
        return "es negativo"
    }
    // Se retorna texto indicando que es neutro (cero)
    return "es neutro";
}

// Se define función que determina si número es primo
function esPrimo(numero) {
    // Se verifica si número es menor o igual a 1
    if (numero <= 1) return "no es primo";
    // Se verifica caso especial donde 2 es primo
    if (numero === 2) return "es primo";
    // Se itera desde 2 hasta raíz cuadrada del número
    for(let i=2; i<=Math.sqrt(numero); i++){
        // Se verifica si número es divisible por i
        if(numero%i===0){
            // Se retorna que no es primo si encuentra divisor
            return "no es primo"
        }
    }
    // Se retorna que es primo si no encuentra divisores
    return "es primo";

}

// Se define función principal que coordina análisis del número
function principal() {
    // Se solicita número al usuario y se convierte a entero
    let numero=parseInt(prompt("Ingrese un numero: "));
    // Se valida que entrada sea un número válido
    if (isNaN(numero)) {
        // Se muestra mensaje de error si no es válido
        console.log("Por favor, ingrese un número entero válido.");
        // Se termina ejecución de función
        return;
    }
    // Se determina si número es par o impar
    let parOimpar=parImpar(numero);
    // Se determina si número es positivo o negativo
    let posOneg=positivoNegativo(numero);
    // Se determina si número es primo
    let par=esPrimo(numero);
    // Se imprime resultado completo con todas las características
    console.log(`El numero ${numero} ${parOimpar}, ${posOneg} y ${par}`  );
}

// Se ejecuta función principal para iniciar programa
principal();