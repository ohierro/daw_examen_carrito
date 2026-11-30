// =============================================================================
// PARTE 3 · La página: manejo del DOM (3,5 puntos)
//
// La estructura de la página está en index.html. Los elementos que vas a usar:
//
//   #form-articulo  formulario con los campos #producto, #categoria, #precio
//                   y #cantidad
//   #cesta          <section> donde se pintan los artículos
//   #totales        <p> con el número de productos y el importe total
//   #quitar-ultimo  botón que quita el último artículo
//
// Esta parte reutiliza tres funciones de la parte 1: formatearPrecio,
// importeTotal y quitarUltimo. Tienen que funcionar para que pasen algunos
// tests de aquí.
//
// Comprueba sólo esta parte con:  npm run test:interfaz
// =============================================================================

const { formatearPrecio, importeTotal, quitarUltimo } = require('./cesta');

/**
 * 3.1 · Crea (sin añadirlo a la página) el <div> de un artículo, con tres
 * <span> (producto, cantidad e importe) y un botón "Eliminar":
 *
 *   <div class="linea" data-id="1">
 *     <span class="producto">Manzanas</span>
 *     <span class="cantidad">x4</span>
 *     <span class="importe">5,00 €</span>
 *     <button class="eliminar">Eliminar</button>
 *   </div>
 *
 * El importe es precio × cantidad, escrito con formatearPrecio.
 * Usa document.createElement. Devuelve el <div>.
 */
const crearLinea = (articulo) => {
  // TODO
};

/**
 * 3.2 · Vacía el contenedor que recibe y añade una línea (crearLinea) por cada
 * artículo de la cesta. Si se llama dos veces, no se duplican las líneas.
 */
const pintarCesta = (cesta, contenedor) => {
  // TODO
};

/**
 * 3.3 · Escribe en el elemento que recibe cuántos artículos hay en la cesta y
 * su importe total (con formatearPrecio), con este formato exacto (siempre
 * en plural):
 *
 *   actualizarTotales(cesta, document.querySelector('#totales'));
 *     // <p id="totales">3 productos · 12,50 €</p>
 */
const actualizarTotales = (cesta, elemento) => {
  // TODO
};

/**
 * 3.4 · Pone la página en marcha con la cesta recibida. Al llamarla:
 *
 *   a) Pinta la cesta en #cesta y los totales en #totales.
 *   b) Botón #quitar-ultimo: quita el último artículo de la cesta
 *      (quitarUltimo) y actualiza la página.
 *   c) Botones "Eliminar" de cada línea: quitan ESE artículo de la cesta
 *      (búscalo por su id) y actualizan la página. Pista: delegación de
 *      eventos sobre #cesta, event.target.closest('.linea') y dataset.
 *   d) Formulario #form-articulo: al enviarlo, sin recargar la página, añade
 *      al final de la cesta un artículo nuevo con los valores de los campos
 *      (precio y cantidad como números; como id, uno mayor que el mayor
 *      existente, o 1 si la cesta está vacía) y actualiza la página.
 *
 * Importante: la cesta recibida se MODIFICA (push, pop, splice...); no crees
 * una nueva, porque los tests miran ese mismo array.
 */
const iniciar = (cesta) => {
  // TODO
};

module.exports = { crearLinea, pintarCesta, actualizarTotales, iniciar };
