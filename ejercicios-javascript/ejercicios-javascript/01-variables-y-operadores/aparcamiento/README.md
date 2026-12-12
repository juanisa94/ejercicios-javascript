# Aparcamiento: contador de plazas

## Enunciado

Un aparcamiento tiene 40 plazas libres al abrir. Durante la mañana ocurre esto, en este orden:

1. Entran 12 coches.
2. Sale 1 coche.
3. Entran 5 coches más.
4. Salen 3 coches.

Guarda las plazas libres en una variable `plazasLibres` y aplica cada evento con `+=`, `-=`, `++` o `--`. Un coche que entra ocupa una plaza (las libres bajan) y uno que sale la libera (las libres suben).

Muestra `Quedan X plazas libres`.

## Conceptos practicados

- Operadores de asignación `+=`, `-=`
- Incremento y decremento `++`, `--`
- Seguir el valor de una variable paso a paso

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y mira el resultado en la consola: `F12` → pestaña **Console**.

## Resultado esperado

Valor de `plazasLibres` tras cada evento: 28 → 29 → 24 → 27.

Mensaje final: `Quedan 27 plazas libres`
