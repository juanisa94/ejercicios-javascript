// Ejercicio: Almacén: cajas llenas y sueltas
//
// Enunciado:
// Un almacén empaqueta productos en cajas. Tienes 250 unidades y en cada caja caben 12.
//
// Calcula:
//
// 1. Cuántas cajas se llenan por completo.
// 2. Cuántas unidades quedan sueltas.
// 3. Cuántas cajas hacen falta en total si las unidades sueltas también necesitan una caja.
//
// Muestra los resultados con template strings.
//
// Conceptos: const y let, Math.floor, Operador resto %, Math.ceil, Template strings
//
// La solución:

let unidadess = 250
const capacCaja = 12
let cajasLlenas = Math.floor(unidadess/capacCaja)
let unidadesSueltas = unidadess%capacCaja
let cajasNecesarias = Math.ceil(unidadess/capacCaja)
console.log(`Con ${unidadess} unidades y una capacidad de ${capacCaja} unidades por caja se obtinen: ${cajasLlenas} cajas llenas y 
${unidadesSueltas} unidades sueltas.`)

console.log(`Necesitas en total ${cajasNecesarias} cajas.`)

