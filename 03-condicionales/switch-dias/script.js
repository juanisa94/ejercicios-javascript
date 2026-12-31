// Ejercicio: Switch: día de la semana
//
// Enunciado:
// Dada la variable numérica `dia`, escribe un `switch` que muestre:
//
// - `1` → `Lunes`
// - `2` → `Martes`
// - `3` → `Miércoles`
// - `4` → `Jueves`
// - `5` → `Viernes`
// - Cualquier otro número → `Día no válido`
//
// Conceptos: switch, case, break, default, El switch compara con ===: el número 3 y el texto "3" no coinciden
//
// Escribe aquí tu solución:

let dia = parseInt(prompt("Introduce un número del 1 al 5 para el día de la semana:")) 

switch(dia){
    case 1:
        console.log(`Lunes`)
        break
    case 2:
        console.log(`Martes`)
        break
    case 3:
        console.log(`Miércoles`)
        break
    case 4:
        console.log(`Jueves`)
        break
    case 5:
        console.log(`Viernes`)
        break
    default:
        console.log(`Día no válido`)    
}



