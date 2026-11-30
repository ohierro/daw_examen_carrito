// Tests de la PARTE 2. NO MODIFIQUES ESTE FICHERO.
// El número entre paréntesis de cada test es lo que vale.

const { esperar, cargarUnidades, cargarProducto } = require('../src/tienda');

describe('Parte 2 · Promesas', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  test('(0.5) 2.1 esperar devuelve una promesa que se cumple pasado ese tiempo', async () => {
    // Relojes falsos: el test controla el tiempo y no tiene que esperar de verdad.
    jest.useFakeTimers();
    let cumplida = false;
    const promesa = esperar(1000);
    expect(typeof promesa?.then).toBe('function');
    promesa.then(() => {
      cumplida = true;
    });

    await jest.advanceTimersByTimeAsync(999);
    expect(cumplida).toBe(false);
    await jest.advanceTimersByTimeAsync(1);
    expect(cumplida).toBe(true);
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
