// Tests de la PARTE 2. NO MODIFIQUES ESTE FICHERO.
// El número entre paréntesis de cada test es lo que vale.

const { cargarFichas, cargarUnidades, cargarProducto } = require('../src/tienda');

describe('Parte 2 · Promesas', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  test('(0.5) 2.1 cargarFichas pide todos los productos a la vez y los da en orden', async () => {
    // Relojes falsos: el test controla el tiempo y no tiene que esperar de verdad.
    jest.useFakeTimers();
    let fichas = null;
    const promesa = cargarFichas(['LI-01', 'FR-01', 'LA-02']);
    expect(typeof promesa?.then).toBe('function');
    promesa.then((resultado) => {
      fichas = resultado;
    });

    // Cada petición tarda 200 ms. Si se lanzan A LA VEZ, a los 200 ms están
    // todas; si se piden una detrás de otra, harían falta 600 ms.
    await jest.advanceTimersByTimeAsync(200);
    expect(fichas).toEqual([
      { codigo: 'LI-01', nombre: 'Lavavajillas', precio: 3.75, stock: 8 },
      { codigo: 'FR-01', nombre: 'Manzanas', precio: 1.25, stock: 40 },
      { codigo: 'LA-02', nombre: 'Yogur natural', precio: 2.5, stock: 0 },
    ]);
    expect(await cargarFichas([])).toEqual([]);
  });

  test('(0.5) 2.2 cargarUnidades devuelve una promesa con el total de unidades', async () => {
    const promesa = cargarUnidades();
    expect(typeof promesa?.then).toBe('function');
    expect(await promesa).toBe(16);
  });

  test('(0.5) 2.3 cargarProducto devuelve una promesa con la ficha del producto', async () => {
    const promesa = cargarProducto('LA-02');
    expect(typeof promesa?.then).toBe('function');
    expect(await promesa).toEqual({ codigo: 'LA-02', nombre: 'Yogur natural', precio: 2.5, stock: 0 });
  });

  test('(0.5) 2.4 cargarProducto se cumple con null si el producto no existe', async () => {
    const promesa = cargarProducto('XX-99');
    expect(typeof promesa?.then).toBe('function');
    await expect(promesa).resolves.toBeNull();
  });
});
