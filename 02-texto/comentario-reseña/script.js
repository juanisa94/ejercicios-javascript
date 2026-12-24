// Ejercicio: Arreglar un comentario
//
// Enunciado:
// Dado este comentario:
// let comentario = "El producto es malo, muy malo. Envío rápido."
//
// 1. Cambia "malo" por "bueno" con replace y muestra el resultado.
// 2. Muestra una vista previa de los primeros 20 caracteres seguida de "...".
// 3. Muestra el comentario original.
//
// Conceptos: replace, slice, los textos no se modifican
//
// Escribe aquí tu solución:

let comentario = "El producto es malo, muy malo. Envío rápido."
let comentarioArreglado = comentario.replace("malo", "bueno").replace("malo", "bueno")
let vistaPrevia = comentarioArreglado.slice(0, 20)
console.log(comentarioArreglado)
console.log(`${vistaPrevia} + ...`)
console.log(comentario)
