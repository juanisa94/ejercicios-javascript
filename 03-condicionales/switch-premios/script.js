// Ejercicio: Switch: medallas y el break
//
// Enunciado:
// Dado este código con un `break` olvidado:
//
// ```javascript
// let premio = 2;
// switch (premio) {
//   case 1: console.log("Oro");
//   case 2: console.log("Plata");
//   case 3: console.log("Bronce"); break;
//   default: console.log("Sin medalla");
// }
// ```
//
// 1. Predice qué se muestra con `premio` igual a 2, 1, 3 y 4.
// 2. Corrige el código para que cada premio muestre solo su propia medalla.
//
// Conceptos: Efecto de olvidar break (el código sigue cayendo hacia los casos de abajo), default
//
// Escribe aquí tu solución:

let premio = 0;

switch (premio) {
  case 1: 
    console.log("Oro");
    break;
  case 2: 
    console.log("Plata");
    break;
  case 3: 
    console.log("Bronce"); 
    break;
  default: 
    console.log("Sin medalla");
}
