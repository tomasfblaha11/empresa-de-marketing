# Modelo de web para gimnasios

Plantilla para gimnasios de barrio: portada con fotos del gimnasio de fondo, logo, nombre y una frase;
calendario semanal de clases (de la hora de apertura a la de cierre) donde cada clase ocupa su duración
real y, al tocarla, abre un panel con la explicación y reserva por WhatsApp; espacios con fotos, planes y
precios, horario y cómo llegar. Una línea en la portada dice si está abierto ahora (hora de Argentina).

Astro estático, sin cookies ni rastreo. Misma familia visual que la plantilla de inmobiliarias.

## Datos (todo lo del gimnasio va acá, no en los componentes)

- `src/data/gimnasio.json`: nombre, `frase` de la portada, dirección, WhatsApp, Instagram, horario de
  apertura por día (`"0"` = domingo, `null` = cerrado), `grilla` (horas que muestra el calendario),
  `colores` (primario y acento del gimnasio), `portada` (fotos que van pasando de fondo) y, si tiene,
  `logo` (archivo en `public/`, por ejemplo `"logo.svg"`). Con `"demo": true` el sitio no se indexa.
- `src/data/actividades.json`: cada actividad (`tono` del bloque en el calendario, `foto` del panel,
  duración, intensidad 1–3, lugar, cupo, qué traer).
- `src/data/horario.json`: las clases de la semana: `dia` (1 = lunes … 6 = sábado), `hora`, `act`, `profe`.
- `src/data/espacios.json` y `src/assets/fotos/`: los espacios y sus fotos (`hero.jpg` es la de portada).
- `src/data/planes.json`: planes y precios.
- `src/data/creditos.json` y `src/assets/fotos/LICENSES.md`: autores y licencias de las fotos.

## Comandos

```bash
npm install
npm run build
npm test
```
