// Ejercicio: Ámbito local y global
//
// Enunciado:
// Parte A. Un parámetro es una copia local:
//
// ```javascript
// var precio = 100;
// function aplicarDescuento(precio) {
//   precio = precio - 20;
//   alert("Dentro: " + precio);
// }
// aplicarDescuento(precio);
// alert("Fuera: " + precio);
// ```
//
// Parte B. La misma función **sin parámetro**, que modifica directamente la variable global.
//
// Parte C. Una función `retirar(saldo, cantidad)` que **devuelve** el nuevo saldo con `return`, y se guarda en otra variable.
//
// Predice y comprueba qué se muestra en cada parte.
//
// Conceptos: Ámbito local y global, Paso de parámetros por valor (copia), return
//
// Escribe aquí tu solución:

