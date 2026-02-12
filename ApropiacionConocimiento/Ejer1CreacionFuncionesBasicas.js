// Ejercicio 1 – Creación de funciones básicas
// • Crea una función llamada saludoPersonalizado que reciba un nombre como
// parámetro y retorne un mensaje de bienvenida.

// Se importa prompt-sync para leer entrada del usuario desde consola
import promptSync from 'prompt-sync';
const prompt = promptSync({sigint: true});
// Se define función que recibe nombre y retorna saludo personalizado
function saludoPersonalizado(nombre) {
  // Se concatena mensaje de bienvenida con el nombre recibido
  return "Bienvenido " + nombre;
} 
// Se solicita al usuario que ingrese su nombre
const nombreUsuario= prompt("Cual es su nombre?: ");
// Se llama función saludoPersonalizado y se guarda resultado
let bienvenida= saludoPersonalizado(nombreUsuario)
// Se imprime mensaje de bienvenida en consola
console.log(bienvenida);

