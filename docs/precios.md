# Precios — Ceibo Works

Actualizado el 2026-11-27. Cambio principal: **sin contrato de 12 meses** (mínimo 3 meses).

## Plan web

| Región | Cuota mensual | Cada web adicional del mismo dueño |
|---|---|---|
| Nueva Zelanda | NZ$ 79 | NZ$ 69 |
| Australia | A$ 79 | A$ 69 |
| Reino Unido | £ 49 | £ 39 |
| Irlanda | € 55 | € 45 |
| Estados Unidos y otros países | US$ 79 | US$ 69 |
| Chile y Uruguay | US$ 49 | US$ 39 |
| Argentina | Ver **Planes Argentina** más abajo | — |

- **Armado de la web: gratis.**
- **Permanencia: mínimo 3 meses**, después mes a mes y cancela cuando quiera.
- **Pago anual por adelantado: 2 meses gratis** (paga 10, usa 12).

Por qué 3 meses y no 12: a un negocio chico que no nos conoce, 12 meses lo frena. Tres meses
cubren el trabajo de armar la web (que es gratis) y bajan la barrera para decir que sí. El pago
anual con descuento consigue el compromiso de 12 meses sin obligar a nadie.

**Incluye:** alojamiento, certificado de seguridad (HTTPS), copias de respaldo, hasta 2 cambios por
mes, informe mensual de consultas y la configuración de su perfil de Google Business.

**No incluye:** el dominio (lo paga el cliente, unos US$ 15 al año, y queda a su nombre) y páginas
nuevas fuera del plan (US$ 150 cada una, pago único; NZ$ 150 en NZ).

## Plan Pro (webs con panel propio) — aprobado el 2026-11-30

Para negocios que cambian su contenido todas las semanas: inmobiliarias, concesionarias de autos
usados y cualquiera con catálogo. El cliente carga y edita sus fichas desde su propio panel.

| Región | Cuota mensual | Alta (configuración, carga inicial y capacitación) |
|---|---|---|
| Nueva Zelanda | NZ$ 249 | NZ$ 990 |
| Australia | A$ 249 | A$ 990 |
| Reino Unido | £ 149 | £ 590 |
| Irlanda | € 169 | € 690 |
| Estados Unidos y otros países | US$ 179 | US$ 690 |
| Chile y Uruguay | US$ 119 | US$ 390 |
| Argentina | Ver **Planes Argentina** (Professional) | — |

Criterio (2026-12-01): NZ/AU aprobado por Tomas; el resto lo fijé en proporción al plan web de cada
país (unas 2,5 a 3 veces la cuota) y al mercado local (en Argentina, las webs inmobiliarias con panel
se cobran $400.000–800.000 de pago único o $39.000–79.000 por mes en planes de plantilla).

- **Alta gratis** si paga el año por adelantado.
- **Permanencia: mínimo 6 meses**, después mes a mes.
- **Incluye:** panel con login para hasta 3 personas, fichas ilimitadas (fotos achicadas
  automáticamente), consultas guardadas en el panel y enviadas por email, una página por ficha
  preparada para Google, carga inicial de hasta 30 fichas, copias de respaldo diarias y hasta 4
  cambios por mes hechos por nosotros.
- **Extras:** usuario adicional NZ$ 15/mes. Más adelante: conexión con portales (Trade Me,
  realestate.co.nz / realestate.com.au), unos NZ$ 99/mes, cuando esté desarrollada.
- **Costo estimado por cliente:** US$ 10–30/mes (base de datos, fotos y mails), más el Vercel Pro.
- **Antes del primer cliente Pro:** pasar el panel de la plantilla inmobiliaria de demo
  (localStorage) a uno real (login, base de datos y fotos en la nube).
- En la web se muestra en todas las páginas de país ("From …" / "Desde …") y en las internacionales, con link a la inmobiliaria de muestra.

## Planes Argentina — aprobado el 2026-12-03

Exclusivos para negocios de Argentina, en pesos. No se convierten ni se muestran como precio
internacional. En la web: solo en `/es/ar/` (y "desde ARS 59.900" en la página de Paraná).
Datos en `agency/src/i18n/countries.ts` (`plans`) y textos en `agency/src/i18n/content.ts` (`es.plans`).

| Plan | Cuota mensual | Nivel | Permanencia mínima |
|---|---|---|---|
| Essential | ARS 59.900 | Presencia profesional | 3 meses |
| Business (recomendado) | ARS 99.900 | Más consultas | 3 meses |
| Professional | ARS 149.900 | Gestión propia (panel de administración) | 6 meses |

- **Sin costo de alta** en ningún plan (decisión de Tomas, 2026-12-03).
- Pago anual por adelantado: 2 meses sin cargo. Cobro por transferencia o Mercado Pago.
- **Essential:** diseño personalizado, hasta 5 secciones, responsive, WhatsApp, formulario de
  contacto, Google Maps, SEO técnico básico, hosting, SSL, mantenimiento técnico, 1 modificación
  de contenido por mes.
- **Business:** todo lo anterior, más hasta 10 secciones, catálogo de productos o servicios,
  galerías interactivas, formularios personalizados, SEO on-page, optimización de velocidad,
  herramientas de medición y hasta 3 modificaciones por mes.
- **Professional:** todo lo anterior, más catálogos dinámicos, panel de administración, fichas
  individuales, filtros de búsqueda, gestión de fotos y publicaciones, formularios avanzados,
  integraciones específicas dentro del alcance acordado, copias de seguridad diarias y soporte
  prioritario.
- **Se presupuestan aparte:** sistemas de reservas, CRM, tiendas y pagos online, integraciones
  complejas y todo lo que exceda el alcance de cada plan.
- Ya no se ofrece "web adicional del mismo dueño" a ARS 40.000 ni el Pro a ARS 120.000 + alta.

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

```
Hi [Name],

Thanks for getting back to me. Here's how it works:

- I build your website for free. There's nothing to pay upfront.
- If you like it, you keep it for [NZ$79 / US$79] a month. There's no long contract:
  a 3-month minimum, then month to month, and you can cancel whenever you like.
  If you'd rather pay a year upfront, you get 2 months free.
- That covers hosting, security, backups, up to 2 changes a month and a monthly report
  of the enquiries your site brings in. I'll also set up your Google Business profile.
- If you run more than one business, each extra website is [NZ$69 / US$69] a month.
- The domain (your web address) is in your name; it costs around US$15 a year.

To start your free draft, I just need 8 to 10 photos of your work, your services and the
areas you cover. I can have a first version ready within a few days.

Cheers,
Tomas Blaha
Founder, Ceibo Works
https://ceiboworks.com
```

```
Hola [Nombre]:

Gracias por responder. Así funciona:

- Te armo la web gratis. No pagas nada por adelantado.
- Si te gusta, la mantengo por US$49 al mes. No hay contrato largo: mínimo 3 meses y
  después mes a mes, cancelas cuando quieras. Si prefieres pagar el año por adelantado,
  tienes 2 meses gratis.
- Incluye alojamiento, seguridad, copias de respaldo, hasta 2 cambios por mes y la
  configuración de tu perfil de Google Business.
- El dominio (la dirección de tu web) queda a tu nombre; cuesta unos US$15 al año.
- Pagas con tarjeta de débito o crédito por un link de pago seguro, o con PayPal.

Para armar tu borrador solo necesito entre 8 y 10 fotos de tu lugar, las tarifas o
servicios y cómo llegar. En pocos días tienes una primera versión.

Saludos,
Tomas Blaha
Fundador, Ceibo Works
https://ceiboworks.com/es/
```
