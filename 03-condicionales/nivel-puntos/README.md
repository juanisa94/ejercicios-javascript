# Nivel según puntos

## Enunciado

Clasifica a un jugador según su variable `puntos`:

- 90 o más → `Nivel oro`
- 60 o más (pero menos de 90) → `Nivel plata`
- En cualquier otro caso → `Nivel bronce`

## Conceptos practicados

- `if / else if / else`
- Orden de evaluación (de arriba abajo)
- Operador `&&` para rangos
- Error típico: `60 <= x <= 90` no funciona como en matemáticas

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y mira el resultado en la consola: `F12` → pestaña **Console**.

## Resultado esperado

- `puntos = 65` → `Nivel plata`
- `puntos = 95` → `Nivel oro`
- `puntos = 30` → `Nivel bronce`
