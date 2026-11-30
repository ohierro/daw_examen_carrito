/**
 * @jest-environment jsdom
 */

// Tests de la PARTE 3. NO MODIFIQUES ESTE FICHERO.
// El número entre paréntesis de cada test es lo que vale.
// Se ejecutan en jsdom, un navegador simulado: document existe como en Chrome.

const fs = require('node:fs');
const path = require('node:path');
const { crearLinea, pintarCesta, actualizarTotales, iniciar } = require('../src/interfaz');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const cuerpo = html.match(/<body>([\s\S]*)<\/body>/)[1];

const nuevaCesta = () => [
  { id: 1, producto: 'Manzanas', categoria: 'fruta', precio: 1.25, cantidad: 4 },
  { id: 2, producto: 'Leche entera', categoria: 'lácteos', precio: 0.75, cantidad: 6 },
  { id: 5, producto: 'Pan de pueblo', categoria: 'panadería', precio: 1.5, cantidad: 2 },
];

const $ = (selector) => document.querySelector(selector);
const idsPintados = () => [...document.querySelectorAll('#cesta .linea')].map((div) => div.dataset.id);
const textoDe = (linea, selector) => linea.querySelector(selector)?.textContent.trim();

beforeEach(() => {
  // Página limpia en cada test: se pierden también los listeners anteriores.
  document.body.innerHTML = cuerpo;
});

describe('Parte 3 · DOM', () => {
  test('(0.5) 3.1 crearLinea crea el <div class="linea"> con data-id, sus datos y botón Eliminar', () => {
    const div = crearLinea(nuevaCesta()[0]);
    expect(div?.tagName).toBe('DIV');
    expect(div.classList.contains('linea')).toBe(true);
    expect(div.dataset.id).toBe('1');
    expect(textoDe(div, 'span.producto')).toBe('Manzanas');
    expect(textoDe(div, 'span.cantidad')).toBe('x4');
    expect(textoDe(div, 'span.importe')).toBe('5,00 €');
    const boton = div.querySelector('button.eliminar');
    expect(boton).not.toBeNull();
    expect(boton.textContent.trim()).toBe('Eliminar');
    // Sólo se crea, no se añade a la página.
    expect($('#cesta').children).toHaveLength(0);
  });

  test('(0.5) 3.2 pintarCesta pinta una línea por artículo y no duplica al repetir', () => {
    const seccion = $('#cesta');
    pintarCesta(nuevaCesta(), seccion);
    expect(idsPintados()).toEqual(['1', '2', '5']);
    expect(textoDe(seccion.children[2], '.producto')).toBe('Pan de pueblo');
    expect(textoDe(seccion.children[2], '.importe')).toBe('3,00 €');
    pintarCesta(nuevaCesta().slice(0, 2), seccion);
    expect(idsPintados()).toEqual(['1', '2']);
    pintarCesta([], seccion);
    expect(seccion.children).toHaveLength(0);
  });

  test('(0.5) 3.3 actualizarTotales escribe "N productos · importe"', () => {
    const p = $('#totales');
    actualizarTotales(nuevaCesta(), p);
    expect(p.textContent.trim()).toBe('3 productos · 12,50 €');
    actualizarTotales([], p);
    expect(p.textContent.trim()).toBe('0 productos · 0,00 €');
  });

  test('(0.5) 3.4a iniciar pinta la cesta y los totales al arrancar', () => {
    iniciar(nuevaCesta());
    expect(idsPintados()).toEqual(['1', '2', '5']);
    expect($('#totales').textContent.trim()).toBe('3 productos · 12,50 €');
  });

  test('(0.5) 3.4b el botón Quitar el último quita el último artículo', () => {
    const cesta = nuevaCesta();
    iniciar(cesta);
    $('#quitar-ultimo').click();
    expect(cesta.map((a) => a.id)).toEqual([1, 2]);
    expect(idsPintados()).toEqual(['1', '2']);
    expect($('#totales').textContent.trim()).toBe('2 productos · 9,50 €');
  });

  test('(0.5) 3.4c cada botón Eliminar quita su artículo', () => {
    const cesta = nuevaCesta();
    iniciar(cesta);
    $('#cesta .linea[data-id="2"] button.eliminar').click();
    expect(cesta.map((a) => a.id)).toEqual([1, 5]);
    expect(idsPintados()).toEqual(['1', '5']);
    expect($('#totales').textContent.trim()).toBe('2 productos · 8,00 €');
    // Y sigue funcionando después de repintar.
    $('#cesta .linea[data-id="1"] button.eliminar').click();
    expect(cesta.map((a) => a.id)).toEqual([5]);
    expect(idsPintados()).toEqual(['5']);
  });

  test('(0.5) 3.4d el formulario añade un artículo al final sin recargar', () => {
    const cesta = nuevaCesta();
    iniciar(cesta);
    $('#producto').value = 'Detergente';
    $('#categoria').value = 'limpieza';
    $('#precio').value = '3.75';
    $('#cantidad').value = '2';

    const envio = new Event('submit', { bubbles: true, cancelable: true });
    $('#form-articulo').dispatchEvent(envio);

    expect(envio.defaultPrevented).toBe(true);
    expect(cesta).toHaveLength(4);
    expect(cesta[3]).toEqual({
      id: 6,
      producto: 'Detergente',
      categoria: 'limpieza',
      precio: 3.75,
      cantidad: 2,
    });
    expect(idsPintados()).toEqual(['1', '2', '5', '6']);
    expect($('#totales').textContent.trim()).toBe('4 productos · 20,00 €');
  });
});
