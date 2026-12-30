// Ejercicio: Compra sin anidar
//
// Enunciado:
// Reescribe el ejercicio anterior **sin anidar**, usando `&&` y `else if`. Debe tener tres caminos:
//
// 1. Hay stock y el saldo alcanza → `Compra realizada`.
// 2. Hay stock y el saldo no alcanza → `Saldo insuficiente`.
// 3. En cualquier otro caso → `Producto agotado`.
//
// Conceptos: Operador &&, else if, Simplificar condicionales anidados
//
// Escribe aquí tu solución:

let hayStock = true
let saldo    = 20
let precio   = 40

if (hayStock && saldo >= precio){
    console.log(`Compra realizada.`)
}
else if (hayStock && saldo < precio){
    console.log(`No tienes saldo suficiente.`)
}    
else{
    console.log(`No hay Stock.`)
}
