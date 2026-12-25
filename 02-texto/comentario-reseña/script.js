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
let comentarioArreglado = comentario.replace("malo", "bueno")
let comentarioArregladoall = comentario.replaceAll("malo", "bueno")
let vistaPrevia = comentario.slice(0, 20)
console.log(comentarioArreglado)
console.log(comentarioArregladoall)
console.log(`${vistaPrevia}...`)
console.log(comentario)

//¿Qué pasa si reemplazamos "malo" por "bueno" solo una vez?
// Solo reemplaza la primera ocurrencia de "malo" por "bueno".
