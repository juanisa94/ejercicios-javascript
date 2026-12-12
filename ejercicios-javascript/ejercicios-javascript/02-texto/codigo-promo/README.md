# Código promocional

## Enunciado

Dado este código con espacios de más:

`let codigo = "  promo-verano  "`

Muestra en consola:

1. Su longitud (`length`).
2. El texto sin espacios al principio y al final.
3. La longitud del texto sin espacios.
4. El texto sin espacios y en mayúsculas.
5. Si incluye `"verano"`.
6. Si incluye `"VERANO"`.
7. Un mensaje `Código: PROMO-VERANO` con un template string.

## Conceptos practicados

- `length`
- `trim()`
- `toUpperCase()`
- `includes()` (distingue mayúsculas y minúsculas)
- Encadenar métodos

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y mira el resultado en la consola: `F12` → pestaña **Console**.

## Resultado esperado

1. 16
2. `promo-verano`
3. 12
4. `PROMO-VERANO`
5. `true`
6. `false`
7. `Código: PROMO-VERANO`
