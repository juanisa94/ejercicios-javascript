# Compra con condicionales anidados

## Enunciado

Tienes `hayStock`, `saldo` y `precio`. Con condicionales **anidados**:

1. Si hay stock:
   - Si el saldo alcanza para el precio → `Compra realizada`.
   - Si no → `Saldo insuficiente`.
2. Si no hay stock → `Producto agotado`.

## Conceptos practicados

- Condicionales anidados
- Variables booleanas
- Llaves siempre en los bloques

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y mira el resultado en la consola: `F12` → pestaña **Console**.

## Resultado esperado

- `hayStock = true`, `saldo = 40`, `precio = 30` → `Compra realizada`
- `hayStock = false`, `saldo = 100`, `precio = 30` → `Producto agotado`
- `hayStock = true`, `saldo = 20`, `precio = 30` → `Saldo insuficiente`
