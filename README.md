# Examen · La cesta de la compra

Vas a programar la lógica de un pequeño supermercado online: los datos de
la cesta de la compra, la conversación con el servidor de la tienda y la
página que muestra la cesta. Cada parte tiene sus tests, así que **sabrás tu
nota de tests antes de entregar**.

- **Duración:** 2h30m.
- **Sin conexión a internet.** Puedes usar los apuntes que tengas en papel o
  en tu equipo si el profesor lo permite.
- **Material:** este proyecto. Sólo se tocan los tres ficheros de `src/` que
  tienen `// TODO`.

---

## 0 · Antes de empezar (con internet)

Instala las dependencias **mientras todavía tienes conexión**:

```
npm install
npm test
```

Tiene que aparecer la tabla de puntuación con todo a 0. Si es así, el
proyecto está listo y ya puedes trabajar sin internet. Si `npm install`
falla, avisa al profesor **antes** de que se corte la conexión.

---

## 1 · Qué hay en el proyecto

```
src/
  cesta.js       PARTE 1 · la escribes tú (y el extra, al final)
  tienda.js      PARTE 2 · la escribes tú
  interfaz.js    PARTE 3 · la escribes tú
  api.js         servidor simulado        (no se toca)
index.html       estructura de la página  (no se toca)
NOTAS.md         chuleta de JavaScript para consultar
tests/           tests y cálculo de nota  (no se tocan)
```

Cada función de `src/` ya tiene escrito su nombre y sus parámetros, un
comentario que explica qué debe hacer con ejemplos, y un `// TODO` donde va
tu código. **No cambies los nombres de las funciones ni los `module.exports`
del final**: los tests los usan.

Cada artículo de la cesta es un objeto como este. El precio es el de **una
unidad**, en euros, y la cantidad es el número de unidades:

```js
{ id: 1, producto: 'Manzanas', categoria: 'fruta', precio: 1.25, cantidad: 4 }
```

El **importe** de un artículo es `precio × cantidad` (en el ejemplo, 5 €).

---

## 2 · Cómo comprobar tu trabajo

| Orden | Qué ejecuta |
|---|---|
| `npm test` | todos los tests y la nota total |
| `npm run test:cesta` | sólo la parte 1 |
| `npm run test:tienda` | sólo la parte 2 |
| `npm run test:interfaz` | sólo la parte 3 |
| `npm run test:extra` | sólo el extra (no puntúa; ver el final) |

Al final de la salida verás algo así:

```
  PUNTUACIÓN (tests)
  ────────────────────────────────────
  Parte 1 · Datos           2,5 / 4
  Parte 2 · Promesas          1 / 2
  Parte 3 · DOM             1,5 / 3,5
  ────────────────────────────────────
  Total tests                 5 / 9,5
  Revisión del profesor       ? / 0,5
```

Cuando un test falla, Jest te dice qué esperaba (`Expected`) y qué ha
recibido (`Received`). Léelo: suele decir exactamente qué falta.

> Si una parte sale con «el fichero no carga», tienes un error de sintaxis
> (un paréntesis o una llave sin cerrar…). Mientras no lo arregles, esa
> parte vale 0.

---

## 3 · Enunciado

Las partes son **independientes en lo posible**: si te atascas en una
función, pasa a la siguiente. La única dependencia es que la parte 3 usa
`formatearPrecio`, `importeTotal` y `quitarUltimo` de la parte 1. Hazlas
antes de empezar la parte 3: son de las más cortas.

Orden recomendado: parte 1 → parte 2 → parte 3. El tiempo es orientativo.

### Parte 1 · Datos — `src/cesta.js` (4 puntos, ~1h min)

Funciones sobre un array de artículos. **Todas se escriben como funciones
flecha**, cada una con el método que se indica.

| # | Función | Qué hace | Con |
|---|---|---|---|
| 1.1 | `formatearPrecio(euros)` | `12.5` → `'12,50 €'` (dos decimales, coma y `€`) | `toFixed`, `replace` |
| 1.2 | `anadirArticulo(cesta, articulo)` | añade al final **sólo si es válido** (cantidad mayor que 0 y el id no existe ya); devuelve `true` o `false` | `push`, `some` |
| 1.3 | `quitarUltimo(cesta)` | quita el último y lo devuelve; `null` si está vacía | `pop` |
| 1.4 | `deCategoria(cesta, categoria)` | artículos de esa categoría, sin distinguir mayúsculas | `filter` |
| 1.5 | `importeMayorQue(euros)` | **devuelve una función** que dice si el importe de un artículo es mayor | flecha que devuelve flecha |
| 1.6 | `lineasTicket(cesta)` | `['Manzanas x4 · 5,00 €', ...]` | `map` |
| 1.7 | `importeTotal(cesta)` | suma de precio × cantidad de cada artículo (0 si está vacía) | `reduce` |
| 1.8 | `gastoPorCategoria(cesta)` | `{ fruta: 12, lácteos: 10.75 }` | `for...of` o `forEach` |

### Parte 2 · Promesas — `src/tienda.js` (2 puntos, ~45m min)

`src/api.js` imita el servidor de la tienda, que tarda en contestar. Sus
funciones **devuelven promesas**:

- `pedirCesta()` se cumple con el array de la cesta que el cliente dejó
  guardada.
- `pedirProducto(codigo)` se cumple con la ficha del producto del catálogo
  (`{ codigo, nombre, precio, stock }`), o **se rechaza** con un `Error` si
  ese código no existe.

| # | Función | Qué hace |
|---|---|---|
| 2.1 | `cargarFichas(codigos)` | pide la ficha de **todos** los códigos **a la vez** (`Promise.all`) y se cumple con el array de fichas, en el mismo orden |
| 2.2 | `cargarUnidades()` | promesa con el **número total de unidades** de la cesta guardada (suma de las cantidades, con `reduce`) |
| 2.3 | `cargarProducto(codigo)` | promesa con la ficha del producto pedido… |
| 2.4 | | …y si el servidor la rechaza, se cumple con `null` en vez de fallar |

Puedes usar `.then()`/`.catch()` o `async`/`await`.

### Parte 3 · DOM — `src/interfaz.js` (3,5 puntos, ~45 min)

Abre `index.html` para ver los elementos de la página y sus `id`. Los tests
cargan ese mismo HTML en un navegador simulado (jsdom), así que `document`
funciona igual que en Chrome.

| # | Función | Qué hace |
|---|---|---|
| 3.1 | `crearLinea(articulo)` | crea y devuelve `<div class="linea" data-id="1">` con tres `<span>` (clases `producto`, `cantidad` → `x4` e `importe` → `5,00 €`) y un `<button class="eliminar">Eliminar</button>` |
| 3.2 | `pintarCesta(cesta, contenedor)` | vacía el contenedor y añade una línea por artículo |
| 3.3 | `actualizarTotales(cesta, elemento)` | escribe `3 productos · 12,50 €` en el elemento |
| 3.4 | `iniciar(cesta)` | pone la página en marcha (ver abajo) |

`iniciar(cesta)` tiene cuatro piezas, y **cada una puntúa por separado**:

- **a)** Al llamarla, pinta la cesta en `#cesta` y los totales en
  `#totales`.
- **b)** El botón `#quitar-ultimo` quita el último artículo
  (`quitarUltimo`) y actualiza la página.
- **c)** Cada botón «Eliminar» quita **su** artículo (búscalo por el id de
  la línea) y actualiza la página.
- **d)** Al enviar `#form-articulo`, **sin recargar la página**, se añade al
  final un artículo con los valores del formulario. El precio y la cantidad
  se guardan como números, y el id es uno más que el **mayor** existente (1
  si la cesta está vacía). Después se actualiza la página.

`iniciar` **modifica el array que recibe** (`push`, `pop`, `splice`…): no
crees uno nuevo, porque los tests miran ese mismo array.

---

## 4 · Puntuación

| Parte | Puntos |
|---|---|
| Parte 1 · Datos (8 tests × 0,5) | 4 |
| Parte 2 · Promesas (4 tests × 0,5) | 2 |
| Parte 3 · DOM (7 tests × 0,5) | 3,5 |
| Revisión del profesor | 0,5 |
| **Total** | **10** |

Cada test vale lo que indica su título entre paréntesis y se aprueba entero
o no se aprueba.

La **revisión del profesor** comprueba lo que un test no puede ver:

- las funciones de la parte 1 son funciones flecha y usan el método pedido
  (`some`, `filter`, `map`, `reduce`…), no un `for` que haga lo mismo, e
  `importeMayorQue` devuelve una función flecha;
- no hay `var`: se usa `const`, y `let` sólo cuando hace falta;
- el código está ordenado y sin restos (`console.log` de pruebas, código
  comentado).

> **Importante:** el profesor corrige con **sus propios tests originales**.
> Modificar los ficheros de `tests/` no cambia tu nota: sólo te engaña a ti.

---

## 5 · Notas de referencia

Como no tienes internet, en [`NOTAS.md`](NOTAS.md) tienes una chuleta con lo
que vas a necesitar: funciones flecha, métodos de array y sus parámetros,
textos y números (`toFixed`, `replace`), temporizadores, cómo se crea y se
consume una promesa, el DOM y los eventos. Los ejemplos no son la solución
de ningún ejercicio.

---

## 6 · Entrega

1. Ejecuta `npm test` una última vez y apunta tu nota de tests.
2. Entrega **sólo los 3 archivos modificados (cesta, interfaz y tienda)** (comprimidos como
   `nombre_apellido1_apellido2.zip`), **No incluyas NADA QUE NO SEAN LOS 3 FICHEROS (SIN SUBDIRECTORIOS)**
3. Para comprobar, descomprime el fichero y verifica que te queda algo como 
```
john_foo1_foo2/
  | 
  - cesta.js
  - interfaz.js
  - tienda.js
```

**IMPORTANTE: No respetar el formato a rajatabla implica perder 2 puntos en la corrección** 