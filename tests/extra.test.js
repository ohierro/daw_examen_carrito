// Test del EXTRA. NO PUNTÚA y no se ejecuta con `npm test`.
// Se lanza aparte con:  npm run test:extra

const { rankingCategorias } = require('../src/cesta');

const nuevaCesta = () => [
  { id: 1, producto: 'Manzanas', categoria: 'fruta', precio: 1.25, cantidad: 4 },
  { id: 2, producto: 'Pan de pueblo', categoria: 'panadería', precio: 1.5, cantidad: 3 },
  { id: 3, producto: 'Leche entera', categoria: 'lácteos', precio: 0.75, cantidad: 6 },
  { id: 4, producto: 'Detergente', categoria: 'limpieza', precio: 4.5, cantidad: 1 },
  { id: 5, producto: 'Queso curado', categoria: 'lácteos', precio: 6.25, cantidad: 1 },
  { id: 6, producto: 'Naranjas', categoria: 'fruta', precio: 1.75, cantidad: 4 },
];

describe('Extra · Ranking de categorías', () => {
  test('ordena por importe y, si empatan, por orden alfabético', () => {
    expect(rankingCategorias(nuevaCesta())).toEqual([
      { categoria: 'fruta', importe: 12 },
      { categoria: 'lácteos', importe: 10.75 },
      { categoria: 'limpieza', importe: 4.5 },
      { categoria: 'panadería', importe: 4.5 },
    ]);
  });

  test('con una sola categoría hay una sola fila', () => {
    const cesta = [
      { id: 1, producto: 'Lejía', categoria: 'limpieza', precio: 1.5, cantidad: 2 },
      { id: 2, producto: 'Bayetas', categoria: 'limpieza', precio: 2.25, cantidad: 1 },
    ];
    expect(rankingCategorias(cesta)).toEqual([{ categoria: 'limpieza', importe: 5.25 }]);
  });

  test('cada categoría aparece una sola vez y no se modifica la cesta', () => {
    const cesta = nuevaCesta();
    const categorias = rankingCategorias(cesta).map((fila) => fila.categoria);
    expect(new Set(categorias).size).toBe(categorias.length);
    expect(cesta.map((a) => a.id)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test('sin artículos, el ranking está vacío', () => {
    expect(rankingCategorias([])).toEqual([]);
  });
});
