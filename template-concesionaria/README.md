# Modelo de web para concesionarias

Sitio de ejemplo ("Litoral Automotores", ficticia) para mostrar a concesionarias y agencias de autos.
Astro estático. Mismo esqueleto que `template-inmobiliaria/`, adaptado a vehículos.

## Qué tiene

- **Portada:** logo, nombre, eslogan sobre una ilustración propia (ruta hacia la ciudad al atardecer),
  buscador rápido (0 km o usado, marca, carrocería) y los tres puntos fuertes de la concesionaria.
- **Rueda de destacados:** al bajar, un tambor vertical gira y muestra un vehículo por vez, con precio,
  año, kilómetros, caja y combustible. Con "reducir movimiento" se convierte en una fila que se desliza.
- **Listado con filtros:** estado (0 km / usado), marca, carrocería, año desde, kilómetros hasta,
  precio hasta y orden. La búsqueda queda en la dirección (`?cond=usado&marca=Toyota`), así se puede compartir.
- **Página de cada vehículo:** galería, precio, ficha técnica, equipamiento y tres botones de WhatsApp con
  el mensaje ya escrito: consultar, financiación y entregar el usado. Datos estructurados `Car` con `Offer`.
- **Administración (`/admin/`):** alta, edición, borrado, destacados y fotos.

## El panel es una demostración

Guarda los cambios **solo en el navegador** (`localStorage`), sin servidor ni base de datos. El PIN (`1234`)
no es seguridad: solo evita entradas por accidente. Para una concesionaria real (plan Professional) hace
falta login de verdad, base de datos y almacenamiento de fotos, con base y credenciales propias del cliente
(ver `CLAUDE.md`). "Descargar datos" exporta el mismo formato que `src/data/vehiculos.json`.

## Datos

- `src/data/concesionaria.json`: nombre, eslogan, objetivos, contacto, WhatsApp, moneda. Con `"demo": true`
  el sitio no se indexa (meta robots, `robots.txt` y cabecera `X-Robots-Tag`).
- `src/data/vehiculos.json`: los vehículos. `fotos` son nombres de archivo de `src/assets/vehiculos/`
  (sin extensión); la primera es la portada. Campos: marca, modelo, versión, año, km, condición
  (`0km`/`usado`), carrocería, combustible, transmisión, precio, color, puertas, descripción,
  equipamiento, financiación, permuta y destacada.
- Licencias de las fotos: `src/assets/vehiculos/LICENSES.md`.

## Idioma y mercado

Textos de la interfaz en `src/i18n.ts` (español e inglés). La ficha elige con `idioma` (`"es"` o `"en"`)
y `moneda` (`ARS`, `USD`, `CLP`, `UYU`, `NZD`, `AUD`). Si `whatsapp` está vacío, los botones abren un email.
Para otra demo, poner sus fichas en `demos/<nombre>/` y compilar con
`node scripts/use-demo.mjs <nombre> && npm run build`.

## Comandos

```bash
npm install
npm run build
npm test
```
