// Reto 1 – Sistema de cálculo académico
// Crea un programa modularizado que permita registrar el nombre y tres notas de un
// estudiante.
// Debe cumplir con las siguientes funciones:
// • Una función para calcular el promedio.
// • Una función para determinar si aprueba o reprueba.
// • Una función principal que muestre el mensaje final con nombre y resultado.
// Aplica retorno de valores y estructuras condicionales.

// Se importa prompt-sync para leer entrada del usuario desde consola
import promptSync from 'prompt-sync';
const prompt = promptSync({sigint: true});

// Se define función que calcula promedio de tres notas
function calcularPromedio(nt1,nt2,nt3) {
    // Se suman las tres notas y se dividen entre 3
    let promedio=(nt1+nt2+nt3)/3;
    // Se retorna valor del promedio calculado
    return promedio;
}
// Se define función que determina estado académico según promedio
function apruebaReprueba(promedio) {
    // Se evalúa si promedio es mayor o igual a 3.0
    if(promedio>=3.0){
        return "aprobado";
    }
    // Se retorna estado reprobado si no cumple condición
    return "reprobado";
}
// Se define función que construye mensaje final con información del estudiante
function resultado(nombre, resultado, promedio) {
    return "El estudiante "+nombre + " fue "+ resultado + " con un promedio de "+ promedio; 
}
// Se define función principal que coordina todo el proceso
function principal() {
    // Se solicita nombre del estudiante
    let nombre=prompt("Ingrese el nombre del estudiante: ");
    // Se solicitan las notas y se convierten a decimal
    let nota1=parseFloat(prompt("Ingrese la nota 1: "));
    let nota2=parseFloat(prompt("Ingrese la nota 2: "));
    let nota3=parseFloat(prompt("Ingrese la nota 3: "));
    // Se valida que todas las notas sean números válidos y no negativos
    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || nota1<0 || nota2<0 || nota3<0 ){
        // Se muestra mensaje de error si hay valores inválidos
        console.log("Debe ingresar valores numericos igual o mayores que 0");
        // Se termina ejecución de función
        return;
    }
    // Se calcula promedio llamando función con las tres notas
    let promedio=calcularPromedio(nota1,nota2,nota3);
    // Se determina estado académico llamando función con promedio
    let estado=apruebaReprueba(promedio);
    // Se construye mensaje final con nombre, estado y promedio formateado
    let mensaje=resultado(nombre, estado, promedio.toFixed(2));
    // Se imprime mensaje final en consola
    console.log(mensaje)
}
// Se ejecuta función principal para iniciar programa
principal();
