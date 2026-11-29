# Modelo de web para inmobiliarias

Sitio de ejemplo ("Ribera Propiedades", ficticia) para mostrar a inmobiliarias. Astro estático.

## Qué tiene

- **Portada:** logo, nombre, eslogan sobre una ilustración propia del río, buscador rápido y los
  objetivos de la inmobiliaria.
- **Rueda de destacadas:** al bajar, un tambor vertical gira y muestra una propiedad destacada por vez,
  con su precio y datos al costado. Con "reducir movimiento" se convierte en una fila que se desliza.
- **Listado con filtros:** operación, tipo, dormitorios, barrio, precio máximo y orden. La búsqueda queda
  en la dirección (`?op=venta&barrio=Centro`), así se puede compartir.
- **Página de cada propiedad:** galería, precio, expensas, datos, características y botón de WhatsApp con
  el mensaje ya escrito. Datos estructurados `RealEstateListing`.
- **Administración (`/admin/`):** alta, edición, borrado, destacadas y fotos.

## El panel es una demostración

Guarda los cambios **solo en el navegador** (`localStorage`), sin servidor ni base de datos. El sitio lee
esa misma copia, así que en esa computadora se ve todo actualizado. El PIN (`1234`) no es seguridad: solo
evita entradas por accidente. Para una inmobiliaria real hace falta: login de verdad, base de datos y
almacenamiento de fotos (ver `CLAUDE.md`: requiere aprobación). "Descargar datos" exporta el mismo formato
que `src/data/propiedades.json`.

## Datos

- `src/data/inmobiliaria.json`: nombre, eslogan, objetivos, contacto, WhatsApp. Con `"demo": true` el sitio
  no se indexa (meta robots y cabecera `X-Robots-Tag`).
- `src/data/propiedades.json`: las propiedades. `fotos` son nombres de archivo de `src/assets/propiedades/`
  (sin extensión); la primera es la portada.
- Licencias de las fotos: `src/assets/propiedades/LICENSES.md`.

## Idioma y mercado

Los textos de la interfaz están en `src/i18n.ts` (español e inglés). La ficha elige con:

- `idioma`: `"es"` o `"en"`.
- `monedas`: moneda por defecto para venta y alquiler (`USD`, `ARS`, `NZD`, `AUD`).
- `alquilerPeriodo`: `"mes"` (Argentina) o `"semana"` (Nueva Zelanda y Australia).
- `whatsapp`: si está vacío, los botones de contacto abren un email con el mensaje armado.
- `ciudadBase`, `direccionSchema`, `horarioSchema`: ciudad por defecto del panel y datos para Google.

## Demos

- La demo en español usa `src/data/` tal cual (Ribera Propiedades, Paraná).
- `demos/nz/`: Riverstone Property (Whanganui, Nueva Zelanda), en inglés. El proyecto de Vercel de esa demo
  compila con `node scripts/use-demo.mjs nz && npm run build`, que copia sus fichas a `src/data/`.
- Las pruebas leen las fichas activas, así que sirven para cualquier demo.

## Comandos

```bash
npm install
npm run build
npm test
```
