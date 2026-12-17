# pupuleg

Página estática con la rutina de fuerza Push/Pull/Legs. Sin build, sin dependencias:
`index.html` carga `data/app.js` (ES module) en el navegador, que renderiza todo a partir
de `data/programa.js`. Se publica en GitHub Pages vía `.github/workflows/static.yml`
en cada push a `main`.

## Estructura

```
index.html          shell + estilos + <div id="app"> + <noscript> con el bloque A en tablas planas
data/programa.js     todo el contenido del programa como datos (bloque, slots con onda, ejercicios, cinta, reglas...)
data/app.js          lógica de render: selector de bloque A/B/C, onda, cinta, modo mínimo, disclosure de variantes
assets/img/          fotos de demostración (inicio/final) por ejercicio, dataset free-exercise-db
docs/plan-v2.md       especificación completa del programa (fases, catálogo de variantes, reglas)
docs/fuerza-dic26.md   bloque de fuerza (dic 2026): onda de 5 semanas, cargas, cinta y workouts Garmin
```

## Editar el programa

Todo el contenido vive en `data/programa.js`, sin build: guarda el archivo y recarga la página.

- **Cambiar una prescripción:** edita el objeto `prescripcion` del `slot` correspondiente en
  `PROGRAMA.slots` (`series`, `repsMin`, `repsMax`, `rpe`, `descansoMin`, `descansoMax`).
- **Añadir una variante a un ejercicio existente:**
  1. Añade la entrada en `PROGRAMA.ejercicios` con `nombre`, `ejecucion` (dos frases, imperativo,
     un punto técnico y un error a evitar — mismo tono que las demás) y, si hay fotos, `imagen0`/`imagen1`
     apuntando a `assets/img/<id>-0.jpeg` / `-1.jpeg`. Sin fotos, dejar `imagen0`/`imagen1` en `null`
     (se muestra un placeholder con enlace a MuscleWiki).
  2. Añade su id al array `variantes` del `slot` que corresponda, en el orden A → B → C.
- **Bloques:** el programa es un único bloque de fuerza (`PROGRAMA.bloque`) que se repite en
  A → B → C de 5 semanas (`PROGRAMA.bloques`). Los ★ usan siempre su primera variante y su `onda`;
  los accesorios toman la variante del índice del bloque.
- **Modo mínimo:** plantilla aparte en `PROGRAMA.modoMinimo` (dos full-body de 45 min) para
  semanas rotas. No usa el catálogo de variantes.

## Imágenes que faltan

Las variantes nuevas sin foto muestran un marcador neutro con enlace a MuscleWiki en vez de
bloquear el contenido. Para añadir una foto real, cae el par de imágenes en `assets/img/` con
el mismo id del ejercicio (`<id>-0.jpeg` inicio, `<id>-1.jpeg` final) y referencia las rutas
en `imagen0`/`imagen1`.
