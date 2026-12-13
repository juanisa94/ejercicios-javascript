// Ejercicio: Propina en un restaurante
//
// Enunciado:
// En un restaurante la cuenta es de 47.8 € y se deja una propina del 10 %.
//
// 1. Calcula la propina y el total (cuenta más propina).
// 2. Muestra con un template string y `toFixed(2)`: `Propina: X € | Total: Y €`.
// 3. Muestra con `console.log` el `typeof` del total sin `toFixed` y el `typeof` del total con `toFixed(2)`.
//
// Conceptos: toFixed, typeof, Porcentajes, Un + con texto concatena en vez de sumar
//
// La solución:

let cuenta = 47.8;
const propina = 10;
let restpropina = cuenta * propina / 100
let totalcuenta = cuenta + restpropina

console.log(`La propina sera de ${restpropina} € quedando la cuenta en ${totalcuenta.toFixed(2)} €`)
console.log(`La propina sera de ${typeof restpropina} quedando en la cuenta ${typeof totalcuenta.toFixed(2)}`)
console.log(typeof totalcuenta)
