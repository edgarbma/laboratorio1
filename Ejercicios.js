//Ejercicio 1:
//Variables 
let nombre = "Edgar";
let edad = 25;
let ciudad = "San Miguel";

//salida de datos
console.log(`Hola, me llamo ${nombre}, tengo ${edad} años y vivo en ${ciudad}.`);


//ejercicio 2)
//Variables 
let num1 = Number(prompt("Ingrese el primer numero: "));
let num2 = Number(prompt("Ingrese el segundo numero: "));

//solución 
let suma = num1 + num2;
let resta = num1 - num2;
let multiplicacion = num1 * num2;
let division = num1 / num2;

//salida de datos
console.log(`suma: ${suma}`);
console.log(`resta: ${resta}`);
console.log(`multiplicacion: ${multiplicacion}`);
console.log(`division: ${division}`);

//Ejercicio 3
//variables 
let frase = " JavaScript es Genial ";

//Conversiones del texto
let fraseSinEspacios = frase.trim();
let fraseCompleta = fraseSinEspacios.toUpperCase();

//salida de datos
console.log(fraseCompleta);

//Ejercicio 4
//Variables
let precio1 = 25;
let precio2 = 40;
let precio3 = 60;

//Solucion
let subtotal = precio1 + precio2 + precio3;
let descuento = subtotal * 0.15;
let total = subtotal - descuento;

//salida de datos
console.log(`Su total es de: ${total}`)

//Ejercicio 5
//variables 
let nacimiento = 2000;

//Solucion
let actual = new Date().getFullYear();
let tuEdad = actual - nacimiento;

//salida de datos
console.log(`Tu edad es: ${tuEdad}`);

//Ejercicio 6
//variables 
let nombreU = prompt("Ingrese su nombre: ");
let palabra = prompt("Ingrese una palabra: ");

//solucion 
let palabraDentro = nombreU.includes(palabra);

//salida de datos
console.log(palabraDentro);