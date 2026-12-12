# Seleccionar productos por clase

## Enunciado

Con dos productos en el HTML:

1. Obtén todos los elementos con clase `producto` usando `getElementsByClassName`.
2. Dentro del **primer** producto, cambia el texto del `<p>` a `Camiseta - EN OFERTA`, usando `querySelector('p')` sobre ese elemento.

## Conceptos practicados

- `getElementsByClassName`
- `querySelector` sobre un elemento ya seleccionado
- `textContent` sobre el `<p>`, no sobre el `<div>` (así no se borra lo que haya dentro)

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y prueba el resultado directamente en la página.

## Resultado esperado

El primer producto muestra `Camiseta - EN OFERTA`; el segundo no cambia.
