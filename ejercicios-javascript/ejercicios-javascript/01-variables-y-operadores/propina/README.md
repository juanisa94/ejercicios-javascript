# Propina en un restaurante

## Enunciado

En un restaurante la cuenta es de 47.8 € y se deja una propina del 10 %.

1. Calcula la propina y el total (cuenta más propina).
2. Muestra con un template string y `toFixed(2)`: `Propina: X € | Total: Y €`.
3. Muestra con `console.log` el `typeof` del total sin `toFixed` y el `typeof` del total con `toFixed(2)`.

## Conceptos practicados

- `toFixed`
- `typeof`
- Porcentajes
- Un `+` con texto concatena en vez de sumar

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y mira el resultado en la consola: `F12` → pestaña **Console**.

## Resultado esperado

- Propina: 4.78 € y total: 52.58 €
- Mensaje: `Propina: 4.78 € | Total: 52.58 €`
- `typeof` sin `toFixed`: `number`; con `toFixed(2)`: `string`
- `total.toFixed(2) + 1` da `"52.581"` (texto), no 53.58
