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

## De dónde sale cada cosa

| Recurso | Licencia | Nota |
|---|---|---|
| three.js 0.188.0 | MIT | Dibuja el 3D. Versión fija |
| Instrument Sans (Fontsource 5.2.8) | OFL 1.1 | La letra de la marca |
| Voz "Juan" de ElevenLabs | Según el plan de la cuenta | El uso comercial necesita un plan pago |
| Efectos y música | Propios | Se generan por código en `engine/audio.mjs` |
| Capturas de lamanzana.website | Del negocio | Con datos de ejemplo |

Se revisaron dos proyectos de terceros y no se instaló ninguno. De
[claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) (MIT) se tomaron ideas de método:
que todo dependa del tiempo, y el brillo de las luces. El skill "Voxel" de Morphy no publica licencia y pide placa de video.
