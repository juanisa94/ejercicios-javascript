// Ejercicio: Nivel según puntos
//
// Enunciado:
// Clasifica a un jugador según su variable `puntos`:
//
// - 90 o más → `Nivel oro`
// - 60 o más (pero menos de 90) → `Nivel plata`
// - En cualquier otro caso → `Nivel bronce`
//
// Conceptos: if / else if / else, Orden de evaluación (de arriba abajo), Operador && para rangos, Error típico: 60 <= x <= 90 no funciona como en matemáticas
//
// Escribe aquí tu solución:

let puntos = 59.9

if (puntos >= 90){
    console.log(`Nivel Oro`)
}else if(puntos >= 60 && puntos < 90 ){
    console.log(`Nivel plata`)
}else{
    console.log(`Nivel bronce`)
}