// Reto 3 – Sistema de facturación
// Crea un programa que reciba una lista de productos (nombre, precio, cantidad) y calcule:
// • Subtotal por producto.
// • Total sin IVA.
// • IVA total (19%).
// • Valor total a pagar.
// Aplica modularización y retorno de valores.
// Como desafío adicional, implementa la función final como función flecha.

// Se importa prompt-sync para leer entrada del usuario desde consola
import promptSync from 'prompt-sync';
const prompt = promptSync({sigint: true});

// Se declara array para almacenar productos ingresados
let productos=[];
// Se declara array para almacenar subtotales calculados
let subtotal=[];
// Se inicializa variable para total sin IVA
let sinIVA=0;
// Se inicializa variable para valor del IVA
let iva=0;
// Se inicializa variable para total con IVA
let conIVA=0;

// Se define función que calcula subtotal de cada producto
function subTotal(productos) {
    // Se recorre array de productos
    for (let i = 0; i < productos.length; i++) {
        // Se calcula precio total multiplicando precio unitario por cantidad
        let precioProd=(productos[i][1]*productos[i][2]);
        // Se agrega nombre y precio total al array de subtotales
        subtotal.push([productos[i][0], precioProd]);
    }
    // Se retorna array con subtotales calculados
    return subtotal;
}

// Se define función que suma todos los subtotales sin IVA
function totalSinIVA(valores) {
    // Se recorre array de subtotales
    for(let j=0;j<valores.length; j++){
        // Se acumula cada subtotal en variable sinIVA
        sinIVA+=valores[j][1];
    }
    // Se retorna total sin IVA
    return sinIVA;
}

// Se define función flecha que calcula IVA del 19%
const IVATotal=(num)=>{
    // Se calcula IVA multiplicando total por 0.19
    iva=num*0.19;
    // Se retorna valor del IVA
    return iva;
}

// Se define función flecha que calcula total a pagar con IVA
const totalPagar=(total)=>{
    // Se suma total sin IVA más el IVA calculado
    conIVA=sinIVA+total
    // Se retorna total final con IVA
    return conIVA;
}

while(true){
    // Se pregunta si desea ingresar producto
    let pregunta=prompt("Desea ingresar un producto(si/no): ");
    // Se evalúa si respuesta es afirmativa
    if(pregunta.toLowerCase()=="si"){
        // Se solicita nombre del producto
        let nombre=prompt("Ingrese el nombre del producto: ");
        // Se solicita precio y se convierte a decimal
        let precio=parseFloat(prompt("Ingrese el valor del producto: "));
        // Se solicita cantidad y se convierte a entero
        let cant=parseInt(prompt("Ingrese la cantidad que comprar del producto "));
        // Se valida que precio y cantidad sean números válidos mayores que 0
        if(isNaN(precio) || isNaN(cant) || precio<=0 || cant<=0 ){
            // Se muestra error si valores no son válidos
            console.log("La cantidad y el precio del producto deben ser valores numericos mayor que 0")
        }else{
            // Se agrega producto válido al array
            productos.push([nombre,precio,cant]);
        }
        
    // Se evalúa si respuesta es negativa
    }else if(pregunta.toLowerCase()=="no"){
        // Se verifica si no hay productos ingresados
        if(productos.length==0){
            // Se informa que no hay productos para procesar
            console.log("No tiene productos para pagar");
            // Se termina ciclo
            break;
        }else{
            // Se calculan subtotales de productos
            let valor=subTotal(productos);
            // Se muestra encabezado de listado
            console.log("\nLos productos y su total de precio son: ");
            // Se recorre e imprime cada producto con su subtotal
            subtotal.forEach(elemento => console.log(elemento));
            // Se calcula total sin IVA
            let sinIva=totalSinIVA(valor);
            // Se muestra total sin IVA
            console.log("\nEl valor total de los productos sin IVA es de: " + sinIva);
            // Se calcula IVA sobre total
            let conIva=IVATotal(sinIva);
            // Se calcula total final con IVA
            let total=totalPagar(conIva);
            // Se muestra total a pagar
            console.log("El total a pagar con el IVA es de: "+total);
            // Se termina ciclo
            break;
        }
    // Se ejecuta si respuesta no es válida
    }else{
        // Se muestra mensaje solicitando opción válida
        console.log("Ingrese una opcion valida(si/no)")
    }
}