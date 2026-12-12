# Switch: día de la semana

## Enunciado

Dada la variable numérica `dia`, escribe un `switch` que muestre:

- `1` → `Lunes`
- `2` → `Martes`
- `3` → `Miércoles`
- `4` → `Jueves`
- `5` → `Viernes`
- Cualquier otro número → `Día no válido`

## Conceptos practicados

- `switch`, `case`, `break`, `default`
- El `switch` compara con `===`: el número `3` y el texto `"3"` no coinciden

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y mira el resultado en la consola: `F12` → pestaña **Console**.

## Resultado esperado

- `dia = 3` → `Miércoles`
- `dia = "3"` (texto) → `Día no válido`
- `dia = 8` → `Día no válido`
