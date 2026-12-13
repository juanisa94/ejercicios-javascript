// Ejercicio: Código promocional
//
// Enunciado:
// Dado este código con espacios de más:
//
// `let codigo = "  promo-verano  "`
//
// Muestra en consola:
//
// 1. Su longitud (`length`).
// 2. El texto sin espacios al principio y al final.
// 3. La longitud del texto sin espacios.
// 4. El texto sin espacios y en mayúsculas.
// 5. Si incluye `"verano"`.
// 6. Si incluye `"VERANO"`.
// 7. Un mensaje `Código: PROMO-VERANO` con un template string.
//
// Conceptos: length, trim(), toUpperCase(), includes() (distingue mayúsculas y minúsculas), Encadenar métodos
//
// La solución:

let codigo = "  promo-verano  ";

console.log(codigo.length);
console.log(codigo.trim());
console.log(codigo.trim().length);
console.log(codigo.trim().toUpperCase());
console.log(codigo.trim().includes("verano"));
console.log(codigo.trim().includes("VERANO"));

console.log(`Código: ${codigo.trim().toUpperCase()}`);
