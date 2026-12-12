# Verificar edad con validación

## Enunciado

Crea un input para la edad y un botón. Al pulsar, una función `verificarEdad()`:

1. Lee el valor y lo convierte a número con `parseInt`.
2. Si no es un número (`isNaN`) → `Por favor, ingrese un número válido.`
3. Si es 18 o más → `Eres mayor de edad.`
4. Si no → `Eres menor de edad.`

Muestra los mensajes con `alert`.

## Conceptos practicados

- `.value` devuelve siempre texto
- `parseInt` e `isNaN`
- Validar antes de comparar
- `NaN` en una comparación siempre da `false`

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y prueba el resultado directamente en la página.

## Resultado esperado

- `20` → `Eres mayor de edad.`
- `15` → `Eres menor de edad.`
- `abc` o vacío → `Por favor, ingrese un número válido.`
