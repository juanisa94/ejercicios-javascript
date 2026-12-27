// Ejercicio: Acceso a un club
//
// Enunciado:
// Tienes `esSocio`, `tieneInvitacion` y `estaSancionado`.
//
// Puede entrar si es socio **o** tiene invitación, **y además** no está sancionado.
//
// - Si puede entrar → `Acceso permitido`.
// - Si no → `Acceso denegado`.
//
// Conceptos: Operadores &&, || y !, Paréntesis para agrupar condiciones, Cambiar los datos, no la condición, para probar escenarios
//
// Escribe aquí tu solución:

let esSocio = false
let tieneInvitacion = true
let estaSancionado = true


if (esSocio || tieneInvitacion && !estaSancionado){
    console.log(`Acceso permitido`)
}else{
    console.log(`Acceso denegado`)
}
