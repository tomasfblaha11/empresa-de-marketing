# Videos de Ceibo Works

Reels verticales en animación 3D de cubos, con Tomás y su papá como personajes fijos. Los hace el subagente
**editor-de-videos** con la skill **reels-voxel**: alcanza con pedirle a Claude "hacé un reel sobre…" o "/reels-voxel".

| Carpeta | Qué hay |
|---|---|
| `engine/` | El motor: cubos, personajes (`cast.js`), utilería, voz, sonido, render y control |
| `reels/<reel>/` | Un reel: `guion.json`, `scene.js`, `sonidos.js`, la voz y `out/` con el mp4 y la portada |
| `reels/00-fichas/` | Los personajes de frente, costado y espalda, para revisar cambios de aspecto |

Pasos y comandos: `.claude/skills/reels-voxel/SKILL.md`.

## Reels

| # | Tema | Estado |
|---|---|---|
| 01 | La historia de La Manzana (español) | Primera versión, para revisar. No publicar sin el ok del papá de Tomás |
| 02 | TURNOS: reservas de La Manzana | Para el 5/1, a revisar. Necesita el ok del papá |
| 03 | CASA: inmobiliaria | Para el 7/1, a revisar |
| 04 | GYM: gimnasio | Para el 9/1, a revisar |
| 05 | PLANES: precios para Argentina | Para el 12/1, a revisar. Revisar precios antes de publicar |
| 06 | CABAÑA: reservas directas | Para el 14/1, a revisar |
| 07 | PRESUPUESTO: oficios | Para el 16/1, a revisar |

## De dónde sale cada cosa

| Recurso | Licencia | Nota |
|---|---|---|
| three.js 0.188.0 | MIT | Dibuja el 3D. Versión fija |
| Instrument Sans (Fontsource 5.2.8) | OFL 1.1 | La letra de la marca |
| Voz "Juan" de ElevenLabs | Según el plan de la cuenta | El uso comercial necesita un plan pago |
| Efectos y música | Propios | Se generan por código en `engine/audio.mjs` |
| Capturas de lamanzana.website | Del negocio | Con datos de ejemplo |
| Capturas de Ribera Propiedades y Tacurú | Propias | Demos de `template-inmobiliaria/` y `template-gimnasio/`, negocios ficticios |
| Foto del departamento (reel 03) | CC BY 3.0, Anastasiya Lvova | Crédito en el video; ponerlo también en el texto |
| Foto del lago (reel 06) | CC0 | Sin crédito obligatorio |

Se revisaron dos proyectos de terceros y no se instaló ninguno. De
[claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) (MIT) se tomaron ideas de método:
que todo dependa del tiempo, y el brillo de las luces. El skill "Voxel" de Morphy no publica licencia y pide placa de video.
