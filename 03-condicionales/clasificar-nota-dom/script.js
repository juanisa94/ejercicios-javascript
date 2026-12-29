// Ejercicio: Clasificar una nota (con DOM)
//
// Enunciado:
// Dado un input con una nota y un párrafo para el resultado:
//
// 1. Lee el valor del input y conviértelo a número con `parseInt`.
// 2. Si no es un número (`isNaN`), escribe un aviso en el párrafo y añade la clase `error`.
// 3. Si es 9 o más → `Excelente`; si es 5 o más → `Aprobado`; si es menos de 5 → `Suspendido` (con la clase `error`).
// 4. Define en el CSS las clases `.error` y `.correcto`.
//
// Conceptos: getElementById, .value, .textContent, parseInt e isNaN, classList.add, Validar antes de clasificar
// por que se usa value en lugar de innerHTML para obtener el valor del input? Porque value es la propiedad que contiene el
//  valor actual del input, mientras que innerHTML se utiliza para obtener o establecer el contenido HTML de un elemento
// . En este caso, queremos obtener el valor ingresado por el usuario en el input, por lo que usamos value.
//
// Escribe aquí tu solución:
let notaEvaluar = parseInt(document.getElementById("nota2").value)
let resultadosEvaluar = (document.getElementById("resultados2"))

if(isNaN(notaEvaluar)){
    let error = "Por favor introduce una nota correcta"
    resultadosEvaluar.textContent = error
    resultadosEvaluar.classList.add("error")
}
else if (notaEvaluar >= 9 ){
    resultadosEvaluar.textContent = "Excelente"
    resultadosEvaluar.classList.add("correcto")
}
else if (notaEvaluar >= 5){
    resultadosEvaluar.textContent = "Aprobado"
    resultadosEvaluar.classList.add("correcto")
}
else{
    resultadosEvaluar.textContent = "Suspenso"
    resultadosEvaluar.classList.add("error") 
}     









