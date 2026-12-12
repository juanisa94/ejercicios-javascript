# Acceso a un club

## Enunciado

Tienes `esSocio`, `tieneInvitacion` y `estaSancionado`.

Puede entrar si es socio **o** tiene invitación, **y además** no está sancionado.

- Si puede entrar → `Acceso permitido`.
- Si no → `Acceso denegado`.

## Conceptos practicados

- Operadores `&&`, `||` y `!`
- Paréntesis para agrupar condiciones
- Cambiar los datos, no la condición, para probar escenarios

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y mira el resultado en la consola: `F12` → pestaña **Console**.

## Resultado esperado

- `false`, `true`, `false` → `Acceso permitido`
- `false`, `true`, `true` → `Acceso denegado`
- `true`, `false`, `false` → `Acceso permitido`
