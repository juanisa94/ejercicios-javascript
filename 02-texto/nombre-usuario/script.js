// Ejercicio: Generar un nombre de usuario
//
// Enunciado:
// Dados estos datos:
// let nombre = "Lucas"
// let apellido = "Ferrer"
// let anioNacimiento = 1998
//
// Genera un nombre de usuario con la inicial del nombre en minúscula,
// el apellido en minúscula y las dos últimas cifras del año.
// Muestra el usuario, su longitud y el mensaje: "Bienvenido, LUCAS. Tu usuario es ...".
//
// Conceptos: toLowerCase, toUpperCase, slice, String(), length, concatenación
//
// Escribe aquí tu solución:

let nombre = "Lucas"
let apellido = "Ferrer"
let anoNacimineto = 1998

let nombreUsuario = nombre.toLowerCase().slice(0, 1) + apellido.toLowerCase() + anoNacimineto.toString().slice(-2)
let longitud = nombreUsuario.length

console.log(`Bienvenido, ${nombre.toUpperCase()}. Tu usuario es ${nombreUsuario}, con una logintud de ${longitud} caratéres.`)
