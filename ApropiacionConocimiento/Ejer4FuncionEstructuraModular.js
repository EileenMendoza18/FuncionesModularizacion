// Ejercicio 4 – Función con estructura modular
// • Crea un pequeño programa que calcule el valor total de una compra.
// • Debes usar al menos tres funciones:
// o Una función para calcular el subtotal (cantidad × precio).
// o Otra función para calcular el IVA (19%).
// o Una tercera función que retorne el total a pagar.
// • Usa retornos de valor y combina los resultados entre funciones.

// Se importa prompt-sync para leer entrada del usuario desde consola
import promptSync from 'prompt-sync';
const prompt = promptSync({sigint: true});

// Se define función que calcula subtotal multiplicando cantidad por precio
function calcularSubtotal(cant,prec){
    return cant*prec;
}
// Se define función que calcula IVA del 19% sobre el subtotal
function calcularIVA(sub){
    return sub*0.19;
}
// Se define función que suma IVA y subtotal para obtener total a pagar
function totalPagar(iva,subto){
    return subto+iva;
}
// Se define función principal que procesa toda la compra
function procesarCompra() {
    // Se solicita cantidad de productos y se convierte a entero
    let cantidad=parseInt(prompt("Ingrese la cantidad del producto: "));
    // Se solicita precio del producto y se convierte a decimal
    let precio=parseFloat(prompt("Ingrese el valor del prdoucto: "));
    // Se valida que ambos valores sean números válidos
    if (isNaN(cantidad) || isNaN(precio)) {
        // Se muestra mensaje de error si hay valores inválidos
        console.log("Ingrese valores numéricos válidos.");
        // Se termina ejecución de función
        return;
    }
     // Se calcula subtotal llamando función con cantidad y precio
    let subtotal=calcularSubtotal(cantidad, precio);
    // Se calcula IVA llamando función con el subtotal obtenido
    let iva= calcularIVA(subtotal);
    // Se calcula total llamando función con IVA y subtotal
    let total=totalPagar(iva,subtotal);
    // Se imprime total a pagar en consola
    console.log("El total a pagar es de: "+ total + " con el IVA incluido");
    
}
// Se ejecuta función principal para iniciar proceso de compra
procesarCompra();