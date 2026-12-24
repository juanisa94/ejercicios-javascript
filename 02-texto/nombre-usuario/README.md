# Generar un nombre de usuario

## Enunciado

Dados `nombre = "Lucas"`, `apellido = "Ferrer"` y `anioNacimiento = 1998`, genera un nombre de usuario con:

- la inicial del nombre en minúscula,
- el apellido en minúscula,
- las dos últimas cifras del año.

Muestra el usuario, su longitud y el mensaje `Bienvenido, LUCAS. Tu usuario es ...`.

## Conceptos practicados

- `toLowerCase()` y `toUpperCase()`
- `slice()`, también con números negativos
- `String()` para convertir un número en texto
- `length`
- Unir textos con `+` y con template strings

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y mira el resultado en la consola: `F12` → pestaña **Console**.

## Resultado esperado

- Usuario: `lferrer98`
- Longitud: `9`
- Mensaje: `Bienvenido, LUCAS. Tu usuario es lferrer98`