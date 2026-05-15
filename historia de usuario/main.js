const productos = [
  {
    id: 1,
    nombre: "Laptop",
    precio: 2500
  },

  {
    id: 2,
    nombre: "Mouse",
    precio: 80
  },

  {
    id: 3,
    nombre: "Teclado",
    precio: 150
  }
];

function validarProducto(producto) {

  if (
    producto.id &&
    producto.nombre &&
    producto.precio > 0
  ) {
    return true;
  } else {
    return false;
  }
}

console.log("VALIDACIÓN DE PRODUCTOS");

productos.forEach(function(producto) {

  if (validarProducto(producto)) {
    console.log("Producto válido:", producto.nombre);
  } else {
    console.log("Producto inválido");
  }

});

const numeros = new Set([1, 2, 2, 3, 4, 4, 5]);

console.log("SET ORIGINAL:");
console.log(numeros);

numeros.add(10);

console.log("SET CON NUEVO NÚMERO:");
console.log(numeros);

console.log("¿Existe el número 3?");
console.log(numeros.has(3));

numeros.delete(2);

console.log("SET DESPUÉS DE ELIMINAR 2:");
console.log(numeros);

console.log("RECORRIDO DEL SET");

for (const numero of numeros) {
  console.log(numero);
}

const categorias = new Map();

categorias.set("Tecnología", "Laptop");
categorias.set("Accesorios", "Mouse");
categorias.set("Periféricos", "Teclado");

console.log("MAP DE CATEGORÍAS");
console.log(categorias);

console.log("RECORRER OBJETOS CON for...in");

productos.forEach(function(producto) {

  for (const dato in producto) {
    console.log(dato + ": " + producto[dato]);
  }

});

console.log("USANDO Object.keys()");

productos.forEach(function(producto) {
  console.log(Object.keys(producto));
});

console.log("USANDO Object.values()");

productos.forEach(function(producto) {
  console.log(Object.values(producto));
});

console.log("USANDO Object.entries()");

productos.forEach(function(producto) {
  console.log(Object.entries(producto));
});

console.log("RECORRER MAP");

categorias.forEach(function(valor, clave) {

  console.log(
    "Categoría: " + clave +
    " -> Producto: " + valor
  );

});

console.log("LISTA DE PRODUCTOS");
console.log(productos);

console.log("LISTA DE NÚMEROS ÚNICOS");
console.log(numeros);

console.log("CATEGORÍAS Y PRODUCTOS");

categorias.forEach(function(valor, clave) {
  console.log(clave + ": " + valor);
});