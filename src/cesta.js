// =============================================================================
// PARTE 1 · Datos de la cesta de la compra (4 puntos)
//
// Cada artículo de la cesta es un objeto como este (el precio es el de UNA
// unidad, en euros; la cantidad es el número de unidades):
//
//   { id: 1, producto: 'Manzanas', categoria: 'fruta', precio: 1.25, cantidad: 4 }
//
// El IMPORTE de un artículo es precio × cantidad (en el ejemplo, 5 €).
//
// Normas de esta parte:
//   - Todas las funciones se escriben como FUNCIONES FLECHA.
//   - Usa el método de array que se indica en cada una.
//   - No cambies los nombres ni los parámetros: los tests los usan.
//
// Comprueba sólo esta parte con:  npm run test:cesta
// =============================================================================

/**
 * 1.1 · Convierte un número de euros en un texto con DOS decimales, coma
 * decimal y el símbolo del euro separado por un espacio. Sin separador de
 * miles.
 *
 *   formatearPrecio(12.5)      -> '12,50 €'
 *   formatearPrecio(3)         -> '3,00 €'
 *   formatearPrecio(0)         -> '0,00 €'
 *   formatearPrecio(1234.5)    -> '1234,50 €'
 *   formatearPrecio(0.1 + 0.2) -> '0,30 €'   (0.1 + 0.2 es 0.30000000000000004)
 */
const formatearPrecio = (euros) => {
  // TODO
};

/**
 * 1.2 · Añade un artículo AL FINAL de la cesta (modifica la cesta) con push,
 * pero SÓLO si es válido. Devuelve true si lo ha añadido y false si no.
 *
 * Un artículo NO es válido, y no se añade, si:
 *   - su cantidad no es mayor que 0, o
 *   - ya hay en la cesta un artículo con el mismo id (usa some).
 *
 *   anadirArticulo([a1, a2], a3)                         -> true   (queda [a1, a2, a3])
 *   anadirArticulo([a1, a2], { id: 9, cantidad: 0, ... }) -> false
 *   anadirArticulo([a1, a2], { id: 1, cantidad: 2, ... }) -> false  (el id 1 ya existe)
 */
const anadirArticulo = (cesta, articulo) => {
  // TODO
};

/**
 * 1.3 · Quita el ÚLTIMO artículo de la cesta (modifica la cesta) con pop y lo
 * devuelve. Si la cesta está vacía, devuelve null.
 *
 *   quitarUltimo([a1, a2]) -> a2   (y la cesta queda [a1])
 *   quitarUltimo([])       -> null
 */
const quitarUltimo = (cesta) => {
  // TODO
};

/**
 * 1.4 · Devuelve un array NUEVO con los artículos de una categoría, usando
 * filter. No distingue mayúsculas: 'Fruta', 'FRUTA' y 'fruta' valen lo mismo.
 * La cesta original no se modifica.
 *
 *   deCategoria(cesta, 'Lácteos') -> [ ...sólo los artículos de lácteos ]
 */
const deCategoria = (cesta, categoria) => {
  // TODO
};

/**
 * 1.5 · Devuelve una FUNCIÓN que recibe un artículo y dice (true/false) si su
 * IMPORTE (precio × cantidad) es MAYOR que los euros indicados. Pensada para
 * pasársela a filter.
 *
 *   const masDe5 = importeMayorQue(5);
 *   masDe5({ ..., precio: 3, cantidad: 2 })   -> true    (6 €)
 *   masDe5({ ..., precio: 2.5, cantidad: 2 }) -> false   (5 € justos)
 *   cesta.filter(importeMayorQue(5))          -> los artículos de más de 5 €
 */
const importeMayorQue = (euros) => {
  // TODO
};

/**
 * 1.6 · Devuelve un array de textos, uno por artículo, usando map: son las
 * líneas del ticket. Formato: "<producto> x<cantidad> · <importe>", con el
 * importe escrito con formatearPrecio.
 *
 *   lineasTicket([{ producto: 'Manzanas', precio: 1.25, cantidad: 4, ... }])
 *     -> ['Manzanas x4 · 5,00 €']
 */
const lineasTicket = (cesta) => {
  // TODO
};

/**
 * 1.7 · Devuelve el importe total de la cesta (la suma de precio × cantidad de
 * cada artículo), usando reduce. Una cesta vacía cuesta 0.
 *
 *   importeTotal([{ precio: 2, cantidad: 3 }, { precio: 0.5, cantidad: 1 }]) -> 6.5
 *   importeTotal([])                                                         -> 0
 */
const importeTotal = (cesta) => {
  // TODO
};

/**
 * 1.8 · Calcula cuánto se gasta en cada categoría. Recorre la cesta con
 * for...of o con forEach y devuelve un objeto { categoria: importe }.
 *
 *   gastoPorCategoria(cesta) -> { fruta: 12, lácteos: 10.75 }
 *   gastoPorCategoria([])    -> {}
 */
const gastoPorCategoria = (cesta) => {
  // TODO
};

// =============================================================================
// EXTRA (no puntúa) · Sólo si has terminado todo lo demás. Ver el README.
//
// Devuelve el ranking de categorías: un array con TODAS las categorías que
// aparecen en la cesta y su importe, ordenado de más a menos importe. Si dos
// categorías empatan, van por orden alfabético. La cesta no se modifica.
//
//   rankingCategorias(cesta) ->
//     [
//       { categoria: 'fruta', importe: 12 },
//       { categoria: 'lácteos', importe: 10.75 },
//       { categoria: 'limpieza', importe: 4.5 },
//       { categoria: 'panadería', importe: 4.5 },
//     ]
//
// Comprueba el extra con:  npm run test:extra
// =============================================================================
const rankingCategorias = (cesta) => {
  // TODO (extra)
};

module.exports = {
  formatearPrecio,
  anadirArticulo,
  quitarUltimo,
  deCategoria,
  importeMayorQue,
  lineasTicket,
  importeTotal,
  gastoPorCategoria,
  rankingCategorias,
};
