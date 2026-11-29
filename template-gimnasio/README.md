# Modelo de web para gimnasios

Plantilla para gimnasios de barrio: portada con el nombre y un panel "Hoy" (si está abierto y las
próximas clases, con la hora de Argentina), grilla semanal de clases filtrable por actividad, detalle de
cada actividad con reserva por WhatsApp, espacios con fotos, planes y precios, horario y cómo llegar.

Astro estático, sin cookies ni rastreo. Cada actividad tiene el color de un disco olímpico
(`rojo`, `azul`, `amarillo`, `verde`, `blanco`, `grafito`).

## Datos (todo lo del gimnasio va acá, no en los componentes)

- `src/data/gimnasio.json`: nombre, eslogan, dirección, WhatsApp, Instagram, horario de apertura por día
  (`"0"` = domingo, `null` = cerrado), texto "nosotros". Con `"demo": true` el sitio no se indexa.
- `src/data/actividades.json`: cada actividad (color, duración, intensidad 1–3, lugar, cupo, qué traer).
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
