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
let saldo    = 39.9
let precio   = 39.9

if (hayStock){
    if(saldo >= precio)
        console.log(`Compra realizada`)
    else if (saldo < precio)
        console.log(`Saldo insuficiente`)
}else{
    console.log(`Producto agotado`)
}
