# Caja registradora (ejercicio integrador)

## Enunciado

Crea dos funciones:

1. `calcularVenta(precio, descuento)`: si hay descuento, lo resta del precio. Suma el precio final a una variable global `totalVentasDelDia` y devuelve el precio final.
2. `sumarExtras()`: suma con `arguments` todos los números que reciba y devuelve el total.

Prueba con:

```javascript
var venta1 = calcularVenta(100, 20);
var venta2 = calcularVenta(50, 0);
var extras = sumarExtras(5, 10, 15);
```

## Conceptos practicados

- Parámetros
- Variable global modificada desde una función
- `if / else`
- `return`
- `arguments`
- Acumulador con `for`

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y mira el resultado en la consola: `F12` → pestaña **Console**.

## Resultado esperado

- `venta1` = 80
- `venta2` = 50
- `totalVentasDelDia` = 130
- `extras` = 30
