// Tests de la PARTE 1. NO MODIFIQUES ESTE FICHERO.
// El número entre paréntesis de cada test es lo que vale.

const {
  formatearPrecio,
  anadirArticulo,
  quitarUltimo,
  deCategoria,
  importeMayorQue,
  lineasTicket,
  importeTotal,
  gastoPorCategoria,
} = require('../src/cesta');

const nuevaCesta = () => [
  { id: 1, producto: 'Manzanas', categoria: 'fruta', precio: 1.25, cantidad: 4 },
  { id: 2, producto: 'Leche entera', categoria: 'lácteos', precio: 0.75, cantidad: 6 },
  { id: 3, producto: 'Queso curado', categoria: 'lácteos', precio: 6.25, cantidad: 1 },
  { id: 4, producto: 'Naranjas', categoria: 'fruta', precio: 1.75, cantidad: 4 },
];

describe('Parte 1 · Datos', () => {
  test('(0.5) 1.1 formatearPrecio escribe el precio con dos decimales, coma y €', () => {
    expect(formatearPrecio(12.5)).toBe('12,50 €');
    expect(formatearPrecio(3)).toBe('3,00 €');
    expect(formatearPrecio(0.99)).toBe('0,99 €');
    expect(formatearPrecio(0)).toBe('0,00 €');
    expect(formatearPrecio(1234.5)).toBe('1234,50 €');
    // 0.1 + 0.2 da 0.30000000000000004 en JavaScript: hay que redondear.
    expect(formatearPrecio(0.1 + 0.2)).toBe('0,30 €');
  });

  test('(0.5) 1.2 anadirArticulo añade al final sólo si el artículo es válido', () => {
    const cesta = nuevaCesta();
    const nuevo = { id: 9, producto: 'Galletas', categoria: 'panadería', precio: 2, cantidad: 1 };
    expect(anadirArticulo(cesta, nuevo)).toBe(true);
    expect(cesta).toHaveLength(5);
    expect(cesta[4]).toBe(nuevo);
    expect(cesta[0].id).toBe(1);

    const sinUnidades = { id: 10, producto: 'Lejía', categoria: 'limpieza', precio: 1.5, cantidad: 0 };
    expect(anadirArticulo(cesta, sinUnidades)).toBe(false);
    const negativo = { id: 11, producto: 'Lejía', categoria: 'limpieza', precio: 1.5, cantidad: -2 };
    expect(anadirArticulo(cesta, negativo)).toBe(false);
    expect(cesta).toHaveLength(5);

    const idRepetido = { id: 2, producto: 'Mantequilla', categoria: 'lácteos', precio: 2.5, cantidad: 1 };
    expect(anadirArticulo(cesta, idRepetido)).toBe(false);
    expect(cesta).toHaveLength(5);
    expect(cesta[1].producto).toBe('Leche entera');
  });

  test('(0.5) 1.3 quitarUltimo quita y devuelve el último; null si está vacía', () => {
    const cesta = nuevaCesta();
    const ultimo = cesta[3];
    expect(quitarUltimo(cesta)).toBe(ultimo);
    expect(cesta).toHaveLength(3);
    expect(cesta.map((a) => a.id)).toEqual([1, 2, 3]);
    expect(quitarUltimo([])).toBeNull();
  });

  test('(0.5) 1.4 deCategoria filtra sin distinguir mayúsculas y sin tocar la original', () => {
    const cesta = nuevaCesta();
    expect(deCategoria(cesta, 'fruta').map((a) => a.id)).toEqual([1, 4]);
    expect(deCategoria(cesta, 'FRUTA').map((a) => a.id)).toEqual([1, 4]);
    expect(deCategoria(cesta, 'Lácteos').map((a) => a.id)).toEqual([2, 3]);
    expect(deCategoria(cesta, 'LÁCTEOS').map((a) => a.id)).toEqual([2, 3]);
    expect(deCategoria(cesta, 'limpieza')).toEqual([]);
    expect(cesta).toHaveLength(4);
  });

  test('(0.5) 1.5 importeMayorQue devuelve una función que sirve para filter', () => {
    const masDe5 = importeMayorQue(5);
    expect(typeof masDe5).toBe('function');
    expect(masDe5({ precio: 3, cantidad: 2 })).toBe(true);   // 6 €
    expect(masDe5({ precio: 2.5, cantidad: 2 })).toBe(false); // 5 € justos
    expect(masDe5({ precio: 6, cantidad: 0 })).toBe(false);   // 0 €
    expect(nuevaCesta().filter(importeMayorQue(5)).map((a) => a.id)).toEqual([3, 4]);
    expect(nuevaCesta().filter(importeMayorQue(100))).toEqual([]);
  });

  test('(0.5) 1.6 lineasTicket genera "producto xN · importe" para cada artículo', () => {
    expect(lineasTicket(nuevaCesta())).toEqual([
      'Manzanas x4 · 5,00 €',
      'Leche entera x6 · 4,50 €',
      'Queso curado x1 · 6,25 €',
      'Naranjas x4 · 7,00 €',
    ]);
    expect(lineasTicket([])).toEqual([]);
  });

  test('(0.5) 1.7 importeTotal suma precio × cantidad de cada artículo; 0 si está vacía', () => {
    expect(importeTotal(nuevaCesta())).toBe(22.75);
    expect(importeTotal([{ precio: 2, cantidad: 3 }, { precio: 0.5, cantidad: 1 }])).toBe(6.5);
    expect(importeTotal([])).toBe(0);
  });

  test('(0.5) 1.8 gastoPorCategoria suma el importe de cada categoría', () => {
    expect(gastoPorCategoria(nuevaCesta())).toEqual({ fruta: 12, lácteos: 10.75 });
    expect(
      gastoPorCategoria([
        { id: 1, producto: 'Lejía', categoria: 'limpieza', precio: 1.5, cantidad: 2 },
      ]),
    ).toEqual({ limpieza: 3 });
    expect(gastoPorCategoria([])).toEqual({});
  });
});
