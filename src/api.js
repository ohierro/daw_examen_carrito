// =============================================================================
// Servidor simulado de la tienda. NO MODIFIQUES ESTE FICHERO.
//
// Imita el servidor de un supermercado online que tarda un poco en contestar.
// No hace falta conexión: las respuestas salen de las constantes de abajo,
// pero siempre a través de una promesa y con retraso, igual que haría fetch.
// =============================================================================

// La cesta que el cliente dejó guardada en su última visita.
const CESTA_GUARDADA = [
  { id: 1, producto: 'Manzanas', categoria: 'fruta', precio: 1.25, cantidad: 4 },
  { id: 2, producto: 'Leche entera', categoria: 'lácteos', precio: 0.75, cantidad: 6 },
  { id: 3, producto: 'Pan de pueblo', categoria: 'panadería', precio: 1.5, cantidad: 2 },
  { id: 4, producto: 'Plátanos', categoria: 'fruta', precio: 2.25, cantidad: 1 },
  { id: 5, producto: 'Yogur natural', categoria: 'lácteos', precio: 2.5, cantidad: 2 },
  { id: 6, producto: 'Lavavajillas', categoria: 'limpieza', precio: 3.75, cantidad: 1 },
];

// El catálogo de la tienda, con el stock de cada producto.
const PRODUCTOS = [
  { codigo: 'FR-01', nombre: 'Manzanas', precio: 1.25, stock: 40 },
  { codigo: 'FR-02', nombre: 'Plátanos', precio: 2.25, stock: 25 },
  { codigo: 'LA-01', nombre: 'Leche entera', precio: 0.75, stock: 60 },
  { codigo: 'LA-02', nombre: 'Yogur natural', precio: 2.5, stock: 0 },
  { codigo: 'PA-01', nombre: 'Pan de pueblo', precio: 1.5, stock: 15 },
  { codigo: 'LI-01', nombre: 'Lavavajillas', precio: 3.75, stock: 8 },
];

// Devuelve una copia para que nadie pueda modificar los datos originales.
const copiar = (objeto) => ({ ...objeto });

/**
 * Pide la cesta guardada del cliente. Tarda unos 300 ms.
 * @returns {Promise<Array>} promesa que se cumple con el array de artículos
 */
const pedirCesta = () =>
  new Promise((resolve) => {
    setTimeout(() => resolve(CESTA_GUARDADA.map(copiar)), 300);
  });

/**
 * Pide la ficha de un producto del catálogo por su código. Tarda unos 200 ms.
 * Si el código no existe, la promesa se RECHAZA con un Error.
 * @param {string} codigo  p. ej. 'FR-01'
 * @returns {Promise<Object>} promesa que se cumple con el producto
 */
const pedirProducto = (codigo) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const producto = PRODUCTOS.find((p) => p.codigo === codigo);
      if (producto) {
        resolve(copiar(producto));
      } else {
        reject(new Error(`No existe el producto ${codigo}`));
      }
    }, 200);
  });

module.exports = { pedirCesta, pedirProducto };
