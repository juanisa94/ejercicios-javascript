# Clasificar una nota (con DOM)

## Enunciado

Dado un input con una nota y un párrafo para el resultado:

1. Lee el valor del input y conviértelo a número con `parseInt`.
2. Si no es un número (`isNaN`), escribe un aviso en el párrafo y añade la clase `error`.
3. Si es 9 o más → `Excelente`; si es 5 o más → `Aprobado`; si es menos de 5 → `Suspendido` (con la clase `error`).
4. Define en el CSS las clases `.error` y `.correcto`.

## Conceptos practicados

- `getElementById`, `.value`, `.textContent`
- `parseInt` e `isNaN`
- `classList.add`
- Validar antes de clasificar

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y prueba el resultado directamente en la página.

## Resultado esperado

- Input vacío → aviso en color de `.error`
- `7` → `Aprobado` en color de `.correcto`
- `3` → `Suspendido` en color de `.error`
