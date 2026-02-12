// Ejercicio 2 – Función con parámetros y retorno
// • Diseña una función llamada calcularPromedio que reciba tres notas y retorne el
// promedio final del estudiante.
// • Si el promedio es mayor o igual a 3.0, muestra un mensaje indicando que aprobó;
// de lo contrario, que reprobó.
// • Aplica operadores lógicos y condicionales.

// Se importa prompt-sync para leer entrada del usuario desde consola
import promptSync from 'prompt-sync';
const prompt = promptSync({sigint: true});

// Se define función que recibe tres notas y retorna mensaje con promedio y estado
function calcularPromedio(nt1,nt2,nt3){
    // Se calcula promedio sumando las tres notas y dividiendo entre 3
    let promedio= (nt1+nt2+nt3)/3;
    // Se evalúa si promedio es mayor o igual a 3.0
    if(promedio>=3.0){
        // Se retorna mensaje de aprobación con el promedio calculado
        return "El estudiante aprobo con un promedio de: " + promedio;
    }else if(promedio<3.0 && promedio>=0){
        // Se retorna mensaje de reprobación con el promedio calculado
        return "El estudiante reprobo con un promedio de: " + promedio;
    }else{
        //Se retorna mensaje de que las notas deben ser numeros mayores o iguales a 0
        return "Las notas deben ser valores numericos mayor o igual a 0";
    }
    

}
function nota() {
    // Se solicitan las notas y se convierten a número decimal
    let nota1= parseFloat(prompt("Ingrese la primera nota del estudiante: "));
    let nota2= parseFloat(prompt("Ingrese la segunda nota del estudiante: "));
    let nota3= parseFloat(prompt("Ingrese la tercera nota del estudiante: "));
    // Se llama función calcularPromedio con las tres notas y se guarda resultado
    let resultadoPromedio=calcularPromedio(nota1,nota2,nota3);
    // Se imprime resultado final en consola
    console.log(resultadoPromedio);
    
}
nota();