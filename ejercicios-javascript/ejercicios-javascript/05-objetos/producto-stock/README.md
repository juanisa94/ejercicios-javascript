# Objeto producto y stock

## Enunciado

Crea un objeto `producto` con `nombre: "Camiseta"`, `precio: 15` y `stock: 30`.

Escribe una función `venderProducto(objetoProducto, cantidad)` que reste la cantidad del stock y devuelva el stock restante.

Llámala con `venderProducto(producto, 12)` y muestra el valor devuelto y también `producto.stock`.

## Conceptos practicados

- Objetos y propiedades
- Un objeto se pasa a una función **por referencia** (no se copia)

## Cómo ejecutarlo

Abre `index.html` en el navegador (doble clic o con la extensión Live Server de VS Code) y mira el resultado en la consola: `F12` → pestaña **Console**.

## Resultado esperado

- Stock devuelto por la función: 18
- `producto.stock` después de la llamada: 18 (la función modificó el objeto original)
