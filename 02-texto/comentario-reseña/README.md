# Arreglar un comentario

## Enunciado

Dado `let comentario = "El producto es malo, muy malo. Envío rápido."`:

1. Cambia `"malo"` por `"bueno"` con `replace` y muestra el resultado.
2. Muestra una vista previa de los primeros 20 caracteres seguida de `...`.
3. Muestra el comentario original.

## Conceptos practicados

- `replace()`, que cambia solo la **primera** coincidencia
- `slice()` para extraer un trozo
- Los textos son inmutables: el original no cambia

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y mira el resultado en la consola: `F12` → pestaña **Console**.

## Resultado esperado

1. `El producto es bueno, muy malo. Envío rápido.` (solo cambia la primera palabra "malo")
2. `El producto es malo,...`
3. `El producto es malo, muy malo. Envío rápido.` (el original no ha cambiado)