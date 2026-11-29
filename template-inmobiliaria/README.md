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

## Comandos

```bash
npm install
npm run build
npm test
```
