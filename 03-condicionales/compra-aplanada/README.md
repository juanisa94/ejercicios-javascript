# Compra sin anidar

## Enunciado

Reescribe el ejercicio anterior **sin anidar**, usando `&&` y `else if`. Debe tener tres caminos:

1. Hay stock y el saldo alcanza → `Compra realizada`.
2. Hay stock y el saldo no alcanza → `Saldo insuficiente`.
3. En cualquier otro caso → `Producto agotado`.

## Conceptos practicados

- Operador `&&`
- `else if`
- Simplificar condicionales anidados

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y mira el resultado en la consola: `F12` → pestaña **Console**.

## Resultado esperado

- `hayStock = true`, `saldo = 20`, `precio = 30` → `Saldo insuficiente`
- `hayStock = false`, `saldo = 100`, `precio = 30` → `Producto agotado`
- `hayStock = true`, `saldo = 40`, `precio = 40` → `Compra realizada` (caso límite)
