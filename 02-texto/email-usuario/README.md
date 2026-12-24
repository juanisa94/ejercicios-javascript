# Normalizar un email

## Enunciado

Dado este email escrito por un usuario, con espacios y mayúsculas de más: `let emailEscrito = "  Maria.Lopez@GMAIL.com "`

1. Guarda en `email` el texto sin espacios y en minúsculas, y muéstralo con `Email normalizado: ...`.
2. Muestra si contiene `"@"`.
3. Muestra si el email normalizado termina en `".com"`.
4. Muestra el nombre de usuario (lo que va antes de la `@`), usando `indexOf` y `slice`.

## Conceptos practicados

- `trim()` y `toLowerCase()`
- `includes()` y `endsWith()`
- `indexOf()` y `slice()`
- Los textos no se modifican: los métodos devuelven un texto nuevo

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y mira el resultado en la consola: `F12` → pestaña **Console**.

## Resultado esperado

- `Email normalizado: maria.lopez@gmail.com`
- Contiene `@`: `true`
- Termina en `.com`: `true`
- `indexOf("@")` da `11`, porque hay 11 caracteres antes de la `@` (la posición empieza a contar en 0)
- Nombre de usuario: `maria.lopez`