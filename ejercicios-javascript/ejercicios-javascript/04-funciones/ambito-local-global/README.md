# Ámbito local y global

## Enunciado

Parte A. Un parámetro es una copia local:

```javascript
var precio = 100;
function aplicarDescuento(precio) {
  precio = precio - 20;
  alert("Dentro: " + precio);
}
aplicarDescuento(precio);
alert("Fuera: " + precio);
```

Parte B. La misma función **sin parámetro**, que modifica directamente la variable global.

Parte C. Una función `retirar(saldo, cantidad)` que **devuelve** el nuevo saldo con `return`, y se guarda en otra variable.

Predice y comprueba qué se muestra en cada parte.

## Conceptos practicados

- Ámbito local y global
- Paso de parámetros por valor (copia)
- `return`

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y mira el resultado en la consola: `F12` → pestaña **Console**.

## Resultado esperado

- Parte A: dentro 80, fuera 100
- Parte B: dentro 80, fuera 80
- Parte C: con saldo 500 y cantidad 150 → saldo original 500, nuevo saldo 350
