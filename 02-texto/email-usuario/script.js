// Ejercicio: Normalizar un email
//
// Enunciado:
// Dado este email escrito por un usuario, con espacios y mayúsculas de más:
// let emailEscrito = "  Maria.Lopez@GMAIL.com "
//
// 1. Guarda en `email` el texto sin espacios y en minúsculas, y muéstralo con "Email normalizado: ...".
// 2. Muestra si contiene "@".
// 3. Muestra si el email normalizado termina en ".com".
// 4. Muestra el nombre de usuario (lo que va antes de la @), usando indexOf y slice.
//
// Conceptos: trim, toLowerCase, includes, endsWith, indexOf, slice
//
// Escribe aquí tu solución:

let emailEscrito = "  Maria.Lopez@GMAIL.com  "

let email = emailEscrito.trim().toLowerCase()

console.log(`Email mal ingresado: ${emailEscrito}`)
console.log(`Email normalizado: ${email}`)
console.log(email.includes("@"))
console.log(email.endsWith(".com"))

let posicion = email.indexOf("@")
let usuario = email.slice(0, posicion)

console.log(posicion)
console.log(usuario)

//¿qué número da indexOf("@") y por qué?
// Da 11 ya que son la cantidad de carateres o cajas que existen antes del "@".