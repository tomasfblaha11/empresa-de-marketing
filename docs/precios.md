# Precios — Ceibo Works

Actualizado el 2026-12-12. Cambio principal: **nuevo enfoque (web + WhatsApp automático) y tres
planes nuevos, Base, IA y Business**, cada uno con implementación (pago único) y cuota mensual.
Detalle de los planes, costos y extras: Claude Doc "Planes Ceibo Works" (2026-12-12).

## Planes — iguales en todos los países (2026-12-12)

Los mismos tres planes en todos los países. Los precios se fijan por país; nunca se convierten de
una moneda a otra. Argentina pasa a cotizar en dólares (se puede cobrar en pesos al cambio del día).
Formato: implementación + cuota mensual.

| País | Base | IA (recomendado) | Business |
|---|---|---|---|
| Argentina | US$ 200 + 50/mes | US$ 350 + 90/mes | US$ 900 + 180/mes |
| Chile | US$ 250 + 60/mes | US$ 450 + 110/mes | US$ 1.200 + 220/mes |
| Uruguay | US$ 250 + 60/mes | US$ 450 + 110/mes | US$ 1.100 + 200/mes |
| Nueva Zelanda | NZ$ 900 + 120/mes | NZ$ 1.600 + 220/mes | NZ$ 3.500 + 450/mes |
| Australia* | A$ 900 + 120/mes | A$ 1.600 + 220/mes | A$ 3.500 + 450/mes |
| Reino Unido* | £ 400 + 55/mes | £ 700 + 99/mes | £ 1.600 + 199/mes |
| Irlanda* | € 450 + 65/mes | € 850 + 119/mes | € 1.850 + 239/mes |
| Estados Unidos y otros países* | US$ 500 + 69/mes | US$ 900 + 129/mes | US$ 1.900 + 259/mes |

\* Propuesta por analogía con Nueva Zelanda, pendiente de confirmar por Tomas.

- **Implementación:** se paga una vez al empezar (armado de la web y configuración del WhatsApp).
- **Mensajes de WhatsApp:** los cobra Meta directamente a la cuenta de WhatsApp Business del
  cliente. Las primeras 1.000 respuestas de cada mes son gratis.
- **Permanencia mínima:** 3 meses en Base e IA, 6 meses en Business. Después, mes a mes.
- **Pago anual por adelantado:** 2 meses sin cargo.
- **El dominio** lo paga el cliente (unos US$ 15 al año) y queda a su nombre.
- **Lanzamiento:** los primeros 3 clientes pagan la mitad de la implementación, a cambio de un testimonio.

**Qué incluye cada plan** (igual en todos los países):

- **Base** (respuestas al instante): web profesional de hasta 5 secciones, adaptada al celular,
  botón de WhatsApp, menú automático de WhatsApp con 5 a 8 respuestas fijas (sin IA), aviso al
  celular del dueño cuando alguien pide una persona, hosting, SSL, mantenimiento y cambios menores.
- **IA** (un asistente que conoce el negocio): todo lo de Base, más web con fichas y galería,
  agente de IA que responde preguntas libres solo sobre el negocio (política de Meta desde el
  15/1/2026), filtro de curiosos y captura de nombre y teléfono, registro de consultas, pase a una
  persona e informe mensual por mail.
- **Business** (cargás una vez, se actualiza en todos lados): todo lo de IA, más panel de
  administración con base de datos (Neon) para el stock, web con filtros, agente que consulta el
  stock real, agenda en Google Calendar con recordatorio, seguimiento a los 3 y 10 días, resumen
  para el vendedor, panel de consultas en vivo, reporte mensual, copias diarias y soporte prioritario.
- **Se presupuestan aparte:** agenda de visitas en IA, campañas de anuncios que abren WhatsApp,
  tiendas y pagos online, publicación en portales y todo lo que exceda el plan.

**Dónde está en la web:** precios en `agency/src/i18n/countries.ts` (`plans`) y en
`agency/src/i18n/content.ts` (`settings.currencies`, para las páginas internacionales y por rubro);
textos en `content.ts` (`en.plans` y `es.plans`); plan recomendado en `recommendedPlan`. El botón
flotante de WhatsApp aparece solo cuando `settings.whatsapp` tiene número.

**Pendiente de aprobar antes de publicarlo** (no está en la web):
- Qué cuenta como un cambio menor (propuesta: un cambio sobre contenido existente de hasta unos 30
  minutos; secciones o funciones nuevas se presupuestan).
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

- For a business like yours I'd suggest the [Base / AI / Business] plan: [setup] once to set up
  your website and WhatsApp, then [price] a month.
- WhatsApp messages are billed by Meta to your own account, and the first 1,000 replies each
  month are free.
- No long contract: a 3-month minimum on Base and AI (6 months on Business), then month to month.
  Pay a year upfront and you get 2 months free.
- The domain (your web address) is in your name; it costs around US$15 a year.

Here's the draft I made for you, have a look on your phone: [LINK]

Cheers,
Tomas Blaha
Founder, Ceibo Works
```

```
Hola [Nombre]:

Gracias por responder. Así funciona:

- Para un negocio como el tuyo te recomiendo el plan [Base / IA / Business]: [implementación] una
  sola vez para armar la web y el WhatsApp, y después [precio] por mes.
- Los mensajes de WhatsApp los cobra Meta a la cuenta de tu negocio, y las primeras 1.000
  respuestas de cada mes son gratis.
- No hay contrato largo: mínimo 3 meses en Base e IA (6 en Business) y después mes a mes.
  Pagando el año por adelantado, tenés 2 meses sin cargo.
- El dominio (la dirección de tu web) queda a tu nombre; cuesta unos US$15 al año.

Acá está la muestra que armé para vos, mirala en el celular: [LINK]

Saludos,
Tomas Blaha
Fundador, Ceibo Works
```
