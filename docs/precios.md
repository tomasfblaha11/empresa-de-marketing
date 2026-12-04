# Precios — Ceibo Works

Actualizado el 2026-12-04. Cambio principal: **los mismos tres planes (Essential, Business, Professional) en todos los países**, sin costo de alta.

## Planes — iguales en todos los países (aprobado el 2026-12-04)

Los mismos tres planes en todos los países, cada uno en su moneda. Los precios se fijan por país;
nunca se convierten de una moneda a otra. Los pesos son solo para negocios de Argentina.

| País | Essential | Business (recomendado) | Professional |
|---|---|---|---|
| Argentina | ARS 59.900 | ARS 99.900 | ARS 149.900 |
| Chile y Uruguay | US$ 49 | US$ 79 | US$ 119 |
| Nueva Zelanda | NZ$ 79 | NZ$ 139 | NZ$ 249 |
| Australia | A$ 79 | A$ 139 | A$ 249 |
| Reino Unido | £ 49 | £ 89 | £ 149 |
| Irlanda | € 55 | € 99 | € 169 |
| Estados Unidos y otros países | US$ 79 | US$ 129 | US$ 179 |

Criterio (Tomas, 2026-12-04): Essential = el plan web que ya estaba aprobado en cada país;
Professional = el Pro aprobado el 2026-11-30 (cuota mensual); Business en el medio.

- **Sin costo de alta en ningún plan ni en ningún país.** El Professional ya no cobra alta.
- **Permanencia mínima:** 3 meses en Essential y Business, 6 meses en Professional. Después, mes a mes.
- **Pago anual por adelantado:** 2 meses sin cargo.
- **El dominio** lo paga el cliente (unos US$ 15 al año) y queda a su nombre.
- Ya no se ofrece "web adicional del mismo dueño" ni el plan único con 2 cambios por mes, informe
  mensual y configuración del perfil de Google Business.

**Qué incluye cada plan** (igual en todos los países):

- **Essential** (presencia profesional): diseño personalizado, hasta 5 secciones, responsive,
  WhatsApp, formulario de contacto, Google Maps, SEO técnico básico, hosting, SSL, mantenimiento
  técnico, 1 modificación de contenido por mes.
- **Business** (más consultas): todo lo anterior, más hasta 10 secciones, catálogo de productos o
  servicios, galerías interactivas, formularios personalizados, SEO on-page, optimización de
  velocidad, herramientas de medición y hasta 3 modificaciones por mes.
- **Professional** (gestión propia): todo lo anterior, más catálogos dinámicos, panel de
  administración, fichas individuales, filtros de búsqueda, gestión de fotos y publicaciones,
  formularios avanzados, integraciones específicas dentro del alcance acordado, copias de
  seguridad diarias y soporte prioritario.
- **Se presupuestan aparte:** sistemas de reservas, CRM, tiendas y pagos online, integraciones
  complejas y todo lo que exceda el alcance de cada plan.

**Dónde está en la web:** precios en `agency/src/i18n/countries.ts` (`plans`) y en
`agency/src/i18n/content.ts` (`settings.currencies`, para las páginas internacionales y por rubro);
textos en `content.ts` (`en.plans` y `es.plans`). Cobro: Argentina por transferencia o Mercado
Pago; el resto con tarjeta por link de pago o PayPal (ver `pay` de cada país).

**Costo estimado por cliente Professional:** US$ 10–30/mes (base de datos, fotos y mails), más el
Vercel Pro. Antes del primer cliente Professional: pasar el panel de la plantilla inmobiliaria de
demo (localStorage) a uno real (login, base de datos y fotos en la nube).

**Pendiente de aprobar antes de publicarlo** (no está en la web):
- Qué cuenta como una modificación (propuesta: un cambio sobre contenido existente, como un texto,
  una foto, un precio, un horario o una ficha, de hasta unos 30 minutos; secciones o funciones
  nuevas se presupuestan).
- Qué pasa con la web al cancelar (ver "Si el cliente se va": es una regla interna, no publicada).
- Si hay aviso previo para cancelar.

## Si el cliente se va

- El dominio siempre es suyo.
- Después de 12 meses pagados, puede quedarse con la web (le entregamos los archivos) sin costo.
- Antes de 12 meses, puede llevársela con un pago único equivalente a 6 cuotas, o simplemente
  darla de baja.

## Reglas internas

- Primeros 5 clientes: precio congelado mientras sigan, a cambio de un testimonio y permiso para
  mostrar su web como ejemplo.
- Revisar precios después del cliente 5.
- Cobro: Payoneer (solicitud de pago con tarjeta) como principal, PayPal como alternativa;
  Argentina por transferencia o Mercado Pago. Ver `docs/mercados-chile-uruguay.md`.
- Pendiente con el contador antes del primer cobro: facturación de exportación de servicios (factura E).

## Respuesta tipo a "¿cuánto cuesta?"

Se manda junto con el link a la muestra, cuando el negocio ya respondió. Elegir el plan que le
corresponde según su rubro y poner los precios de su país (tabla de arriba).

```
Hi [Name],

Thanks for getting back to me. Here's how it works:

- There's no setup fee: building your website is included in the monthly price.
- For a business like yours I'd suggest [Essential / Business / Professional] at [price] a month.
  The three plans are Essential [price], Business [price] and Professional [price].
- No long contract: a 3-month minimum on Essential and Business (6 months on Professional),
  then month to month. Pay a year upfront and you get 2 months free.
- The domain (your web address) is in your name; it costs around US$15 a year.

Here's the draft I made for you, have a look on your phone: [LINK]

Cheers,
Tomas Blaha
Founder, Ceibo Works
```

```
Hola [Nombre]:

Gracias por responder. Así funciona:

- No hay costo de alta: el armado de la web está incluido en la cuota mensual.
- Para un negocio como el tuyo te recomiendo el plan [Essential / Business / Professional], de
  [precio] por mes. Los tres planes son Essential [precio], Business [precio] y Professional [precio].
- No hay contrato largo: mínimo 3 meses en Essential y Business (6 en Professional) y después
  mes a mes. Pagando el año por adelantado, tenés 2 meses sin cargo.
- El dominio (la dirección de tu web) queda a tu nombre; cuesta unos US$15 al año.

Acá está la muestra que armé para vos, mirala en el celular: [LINK]

Saludos,
Tomas Blaha
Fundador, Ceibo Works
```
