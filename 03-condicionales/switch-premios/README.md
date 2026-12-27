# Switch: medallas y el `break`

## Enunciado

Dado este código con un `break` olvidado:

```javascript
let premio = 2;
switch (premio) {
  case 1: console.log("Oro");
  case 2: console.log("Plata");
  case 3: console.log("Bronce"); break;
  default: console.log("Sin medalla");
}
```

1. Predice qué se muestra con `premio` igual a 2, 1, 3 y 4.
2. Corrige el código para que cada premio muestre solo su propia medalla.

## Conceptos practicados

- Efecto de olvidar `break` (el código sigue cayendo hacia los casos de abajo)
- `default`

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y mira el resultado en la consola: `F12` → pestaña **Console**.

## Resultado esperado

Con el código original:

- `premio = 2` → Plata y Bronce
- `premio = 1` → Oro, Plata y Bronce
- `premio = 3` → Bronce
- `premio = 4` → Sin medalla

Con el código corregido, cada valor muestra solo su medalla.
