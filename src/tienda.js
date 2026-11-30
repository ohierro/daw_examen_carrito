// =============================================================================
// PARTE 2 · Hablar con la tienda: promesas (2 puntos)
//
// El "servidor" está en api.js (no lo modifiques). Sus dos funciones devuelven
// PROMESAS y tardan un poco en contestar:
//
//   pedirCesta()           -> promesa con el array de la cesta guardada
//   pedirProducto(codigo)  -> promesa con la ficha del producto; se RECHAZA si no existe
//
// Puedes usar .then()/.catch() o async/await, lo que prefieras.
//
// Comprueba sólo esta parte con:  npm run test:tienda
// =============================================================================

const { pedirCesta, pedirProducto } = require('./api');

/**
 * 2.1 · Recibe un array de códigos y pide al servidor la ficha de cada uno,
 * TODAS A LA VEZ (no una detrás de otra), con Promise.all. Devuelve una
 * promesa que se cumple con el array de fichas, en el mismo orden que los
 * códigos. Con un array vacío, se cumple con [].
 *
 *   cargarFichas(['LI-01', 'FR-01']).then((f) => console.log(f));
 *     // [ { codigo: 'LI-01', nombre: 'Lavavajillas', ... },
 *     //   { codigo: 'FR-01', nombre: 'Manzanas', ... } ]
 *
 * Cada petición tarda unos 200 ms: con tres códigos, la promesa tiene que
 * cumplirse a los 200 ms, no a los 600.
 */
const cargarFichas = (codigos) => {
  // TODO
};

/**
 * 2.2 · Pide la cesta guardada al servidor y devuelve una promesa que se
 * cumple con el NÚMERO TOTAL DE UNIDADES (la suma de las cantidades de todos
 * los artículos). Usa reduce.
 *
 *   cargarUnidades().then((n) => console.log(n));
 *     // 16
 */
const cargarUnidades = () => {
  // TODO
};

/**
 * 2.3 · Pide la ficha de un producto al servidor y devuelve una promesa que se
 * cumple con ella. Si el servidor la rechaza (no existe), la promesa NO debe
 * rechazarse: se cumple con null.
 *
 *   cargarProducto('FR-01') -> promesa que se cumple con { codigo: 'FR-01', nombre: 'Manzanas', precio: 1.25, stock: 40 }
 *   cargarProducto('XX-99') -> promesa que se cumple con null
 */
const cargarProducto = (codigo) => {
  // TODO
};

module.exports = { cargarFichas, cargarUnidades, cargarProducto };
