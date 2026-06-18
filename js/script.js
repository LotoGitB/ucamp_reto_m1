/*
let name = "Adal";

console.log("Página cargada correctamente");
console.log("Hola, " + name);

name = "Adalberto";

console.log("Hola, " + name);
*/

//Ejercicio 1: Escribe un programa que pida dos números y escriba en la pantalla cuál es el mayor.
/*
let numero1 = parseFloat(prompt("Introduce el primer número:"));
let numero2 = parseFloat(prompt("Introduce el segundo número:"));

//console.log("Número 1: " + numero1);
//console.log(typeof numero1);

if(numero1 > numero2) {
    console.log("El número mayor es: " + numero1);
    alert("El número mayor es: " + numero1);
} else {
    console.log("El número mayor es: " + numero2);
    alert("El número mayor es: " + numero2);
}
*/

//Ejercicio 5: Escribe un programa que pida una frase y escriba las vocales que aparecen en ella.

let frase = prompt("Introduce una frase:");
console.log("Frase introducida: " + frase);

const vocal = "i";

for(let i = 0; i < frase.length; i++) {
    if(frase[i].toLowerCase() === vocal) {
        console.log("Vocal encontrada: " + vocal);
    }
}