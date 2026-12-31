---
name: reels-voxel
description: Hace reels verticales (1080x1920) en animación 3D de cubos con los personajes fijos de Ceibo Works (Tomás con bigote y remera verde con flor de ceibo, y su papá), voz de ElevenLabs, subtítulos palabra por palabra, efectos y música propios. Usar cuando Tomás pide un reel animado, voxel, pixelado o "con el personaje", o corregir uno de videos/reels/.
---

# Reels voxel

Todo está en `videos/` y todos los comandos se corren desde ahí. La primera vez en una sesión: `npm ci --ignore-scripts`.
El modelo para copiar es `reels/03-casa/`: usa `engine/kit.js` (gancho, celular gigante, chat, cierre) y `engine/sets.js`
(lugares y objetos). El 01 es anterior al kit y tiene todo escrito a mano.

## Pasos

1. **Guion** → `reels/<NN-nombre>/guion.json`: 5 o 6 escenas, 95 a 115 palabras (40 a 45 s). En `fuerte` van las
   palabras que salen en rojo. Sin [corchetes]: el programa se niega a leerlos.
2. **Voz** → `NODE_USE_ENV_PROXY=1 node engine/voice.mjs <reel>` dice cuántos caracteres gasta; con `--yes` los genera.
   Cada escena se guarda aparte: cambiar una frase solo paga esa frase. Escribe `tiempos.json` (cada palabra con su segundo).
3. **Escena** → `scene.js`: una función por escena. Todo entra con `at('palabra')`, nunca con segundos escritos a mano,
   así si cambia la voz el video se acomoda solo.
4. **Sonidos** → `sonidos.js`, con las mismas palabras. `node engine/audio.mjs <reel>`.
   Lo que se repite está en `engine/cues.js`.
5. **Fotos** → `node engine/render.mjs <reel> stills 0,2.9,6.5,…` y mirar `out/hoja.jpg`. Al menos 3 por escena, y las
   dudosas en grande (`out/stills/`). Corregir y repetir.
6. **Render** → `node engine/render.mjs <reel> full` de fondo (en la nube, unos 10 a 20 minutos para 42 s; `PAGES` = páginas en paralelo, y no más de 4 en total). Se saltea lo ya
   hecho: si cambia un tramo, borrar solo esos cuadros de `out/frames/` (cuadro = segundo × 30).
7. **Armado y control** → `node engine/encode.mjs <reel> <segundo de portada>` y `node engine/check.mjs <reel>`.
   Todo tiene que dar OK. Mirar `out/hoja-final.jpg`.

## Personajes (no se tocan en las escenas)

`engine/cast.js` es la única fuente de cómo se ven. Para revisar un cambio: `node engine/render.mjs 00-fichas stills 0,1,2,3`.

- **Tomás**: el bigote es su rasgo distintivo: chico y fino, estilo surfer (pedido suyo del 24/12/2026), nunca grande. Se mueve apenas cuando habla. Remera verde con flor de ceibo roja, siempre.
- **Papá**: pelo gris, chomba clara con cuello verde. Es quien sufre el problema y da el visto bueno. Tiene cerca una paleta de pádel.
- **Gesto que se repite**: en el momento de la solución, Tomás clava un cubo rojo de ceibo y el problema se ordena.
- **Frase que se repite**: "Esto se ordena."

`pose(personaje, t, {...})` ubica las manos con `handR` / `handL` = [x, y, z] desde la cadera (R es su mano derecha, a la
izquierda de la pantalla). Alcance: unas 1,0 unidades desde el hombro. `mixPose(a, b, k)` pasa de una pose a otra.
`brows` va de -1 (preocupado) a 1 (enojado); `happy` de 0 a 1.

## Reglas del estilo

- Cada frase tiene su objeto, y aparece en el momento en que se nombra. Nunca más de 2 segundos sin algo nuevo.
- En el cuadro 1 ya hay texto y algo moviéndose. Sin logo ni saludo de entrada.
- El problema ocupa la primera mitad. Ceibo Works se nombra una sola vez, al final.
- Zona segura: caras y textos entre y 230 e y 1560, y lejos del borde derecho. Los subtítulos van en y 1420: no poner nada importante detrás.
- Todo es función del tiempo `t`: nada de `Math.random()` ni de recordar el cuadro anterior. Para azar, `rng(semilla)`.
- Cada escena esconde lo que no usa (`hide(...)`): los decorados se comparten.
- Una luz muy fuerte (`glow` > 1.5) quema los colores; las pantallas van con `light` cerca de 0.86.

## El gancho (los primeros 3 segundos)

- Entre 67 y 89% de la gente pasa los reels ahí (dato de Tomás, diciembre 2026). Es lo primero que se diseña y se revisa.
- La frase ENTERA se lee desde el cuadro 0, y cada palabra se pone roja cuando se dice (`film(...)` del kit lo hace solo).
- El cuadro 0 ya cuenta el problema con la imagen, sin sonido: alguien haciendo algo, en movimiento. Mirarlo siempre en grande.
- 6 escenas y de 32 a 42 s. Cierre fijo: "Esto se ordena." + "Eso hacemos en Ceibo Works." + "Comentá PALABRA y te muestro…".

## Reglas de contenido

- No inventar cifras, testimonios ni datos. Las webs reales se muestran con capturas reales y datos de ejemplo
  (ver `engine/capture-lamanzana.mjs`: nunca envía el formulario; `engine/capture-demos.mjs` para las demos de inmobiliaria y gimnasio).
  Demos y chats llevan el rótulo "datos de ejemplo" (`k.demo`). Si la foto pide crédito, va en el video y en el texto. Lo recreado se avisa a Tomás.
- Nada de nombres ni teléfonos de clientes. Personas y negocios reales, solo con su ok antes de publicar.
- Estilo propio: sin texturas, logos ni personajes de Minecraft, Roblox u otros.
- Al publicar, marcar "contenido generado con IA" (voz). Publicar es tarea de `/cm`, con el ok de Tomás.

## Voz

La de ahora es "Juan" (es-AR), un reemplazo. Cuando Tomás tenga su voz clonada, cambiar `voz.id` en `guion.json`,
correr `voice.mjs --yes` y volver a renderizar. La clave la agrega el proxy: no pedirla ni escribirla.
