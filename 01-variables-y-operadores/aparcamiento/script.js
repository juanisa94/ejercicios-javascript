// Ejercicio: Aparcamiento: contador de plazas
//
// Enunciado:
// Un aparcamiento tiene 40 plazas libres al abrir. Durante la mañana ocurre esto, en este orden:
//
// 1. Entran 12 coches.
// 2. Sale 1 coche.
// 3. Entran 5 coches más.
// 4. Salen 3 coches.
//
// Guarda las plazas libres en una variable `plazasLibres` y aplica cada evento con `+=`, `-=`, `++` o `--`. Un coche que entra ocupa una plaza (las libres bajan) y uno que sale la libera (las libres suben).
//
// Muestra `Quedan X plazas libres`.
//
// Conceptos: Operadores de asignación +=, -=, Incremento y decremento ++, --, Seguir el valor de una variable paso a paso
//
// La solución:

let plazasLibres = 40;

console.log(plazasLibres += 12) // Entran 12 coches
console.log(plazasLibres -= 1)  // Sale 1 coche
console.log(plazasLibres += 5)  // Entran 5 coches más
console.log(plazasLibres -= 3)  // Salen 3 coches

console.log(`Quedan ${plazasLibres} plazas libres.`)
