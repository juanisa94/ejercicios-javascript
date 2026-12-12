// Ejercicio: reserva de hotel
// Enunciado: calcular el total de una reserva con tasa turística fija de 2 € por noche.
// Conceptos: const, let, operadores, template strings
console.log("-------------------ejercicio--------------------------------------")

const TASA = 2
let huesped = "Juan"
let noche = 3
let precioNoche = 80

let costeNoche = noche*precioNoche
let totalTasa = noche*TASA
let totalReserva = costeNoche + totalTasa

console.log(`La reserva de ${huesped} es: ${noche} noches, por ${totalReserva} €. `)

