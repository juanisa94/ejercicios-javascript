// Ejercicio: Compra con condicionales anidados
//
// Enunciado:
// Tienes `hayStock`, `saldo` y `precio`. Con condicionales **anidados**:
//
// 1. Si hay stock:
//    - Si el saldo alcanza para el precio → `Compra realizada`.
//    - Si no → `Saldo insuficiente`.
// 2. Si no hay stock → `Producto agotado`.
//
// Conceptos: Condicionales anidados, Variables booleanas, Llaves siempre en los bloques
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