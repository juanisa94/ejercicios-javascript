# Dos nombres, un mismo objeto

## Enunciado

```javascript
var jugador1 = { nombre: "Carlos", puntos: 10 };
var jugador2 = jugador1;
jugador2.puntos = jugador2.puntos + 5;
```

Predice qué muestran `jugador1.puntos` y `jugador2.puntos` y explica por qué.

## Conceptos practicados

- Asignar un objeto a otra variable copia la referencia, no el objeto

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y mira el resultado en la consola: `F12` → pestaña **Console**.

## Resultado esperado

Ambos muestran `15`: `jugador1` y `jugador2` apuntan al mismo objeto.
