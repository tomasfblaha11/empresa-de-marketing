# Análisis de prospección por país (2026-12-15)

Pedido de Tomas: ver qué posibilidades hay de encontrar prospectos nuevos en los países elegidos
(Australia, Nueva Zelanda, Reino Unido e Irlanda), cómo contactarlos mejor y cómo escribir los mails
con cordialidad: aunque su negocio hoy funcione bien, adaptarse y mejorar de a poco vale la pena.

Base hasta hoy (`agencia/estado.json`): 545 prospectos (AU 308, NZ 206, UK 8, IE 2).

## 1. Posibilidades por país

| País | Fuente | Tamaño del pozo | Momento del año (dic.) | Prioridad |
|---|---|---|---|---|
| Australia | Yellow Pages AU (`find-yellow.mjs --country AU`) | Muy grande: cientos de pueblos turísticos y regionales sin tocar | Pleno verano: alojamientos y jardineros con mucho trabajo y poco tiempo | **1** (volumen) |
| Irlanda | Registro de Fáilte Ireland, solo Ltd/DAC (`--source failte`) | Chico pero de calidad: cada negocio está registrado y es empresa | Temporada baja: tiempo para pensar la temporada 2027 | **2** (calidad y momento) |
| Reino Unido | Companies House por SIC y pueblo (`--source ch`) | Enorme, pero poco rendimiento: hay que adivinar la web por el nombre | Temporada baja: igual que Irlanda | **3** |
| Nueva Zelanda | Yellow NZ (`find-yellow.mjs`) | Ya muy trabajado (206 y varios rebotes `@xtra.co.nz`); quedan pueblos chicos | Pleno verano | **4** (completar pueblos que falten) |

Ideas concretas para las próximas tandas:

- **AU:** pueblos turísticos chicos, lejos de las capitales: Margaret River, Denmark y Albany (WA);
  Bright, Daylesford, Lorne y Port Fairy (VIC); Mudgee, Kiama y Mollymook (NSW); Stanthorpe y
  Agnes Water (QLD); Victor Harbor y Robe (SA); Bicheno y Strahan (TAS). Rubros: B&B, cottages,
  landscaping, property caretaking.
- **IE:** Kerry (Dingle, Kenmare), Clare (Lahinch, Doolin), Donegal, West Cork y Connemara.
  Solo alojamientos cuyo dueño en el registro es Ltd/DAC.
- **UK:** SIC 55209 (alojamiento de vacaciones) y 81300 (paisajismo) en Cornwall (St Ives, Padstow,
  Truro), Lake District (Keswick, Ambleside), Cotswolds, Norfolk y Gales (Tenby, Snowdonia).
- **NZ:** solo pueblos que todavía no estén en Gmail; descartar direcciones `@xtra.co.nz` salvo que
  el registro MX y la web del negocio confirmen que siguen activas.

Por qué UK e Irlanda ahora: en diciembre su temporada está quieta y los dueños planifican el año. Un
mail que llega cuando tienen tiempo de leerlo rinde más que uno en plena temporada australiana.

## 2. Mejores formas de contactar (además del mail)

Ordenadas de mayor a menor rendimiento esperado, siempre una por una y nunca en masa:

1. **Mail desde un dominio propio** (por ejemplo `tomas@ceiboworks.com`) en vez de Gmail, con SPF,
   DKIM y DMARC configurados. Da más confianza, llega menos a spam y es coherente con lo que vendemos.
   Mandar pocos por día (15 a 25) y en su horario de mañana.
2. **Formulario de contacto de su propia web**, cuando el negocio tiene web pero no publica email.
   El mensaje es el mismo que el mail y llega directo al dueño.
3. **Mensaje a la página de Facebook o Instagram del negocio**, para los que solo tienen redes (sin
   web). Mensaje corto, cordial y sin enlaces; ofrecer mandar más detalles por mail si les interesa.
4. **Un solo seguimiento** a los 5–7 días hábiles en el mismo hilo (`docs/outreach/seguimiento.md`).
   Muchas respuestas llegan recién con el recordatorio.
5. **Muestra en dos pasos:** primero preguntar ("¿te interesa?"); a quien dice que sí, mandarle la
   muestra armada con su nombre. No mandar enlaces en frío.
6. **Socios locales:** contadores, imprentas, fotógrafos o asociaciones de turismo de los pueblos que
   ya trabajamos. Una recomendación vale más que diez mails en frío.

Qué **no** hacer: WhatsApp o SMS en frío a números de negocios. En Australia, el Spam Act alcanza
también a los SMS y mensajes; en todos los países se percibe como invasivo. WhatsApp se usa solo
cuando el negocio ya respondió.

## 3. Reglas legales de cada país (resumen, no es asesoramiento legal)

- **NZ** (Unsolicited Electronic Messages Act 2007) y **AU** (Spam Act 2003): se puede escribir a una
  dirección que el negocio publicó a la vista, si el mensaje tiene que ver con su actividad y no
  dice "no unsolicited emails". Siempre identificarse y dar una forma de baja que funcione.
- **UK** (PECR) e **IE** (S.I. 336/2011): solo a empresas (Ltd, DAC, LLP), nunca a autónomos ni a
  sociedades comunes. Agregar la línea de privacidad y la de baja.

## 4. Tono de los mails (pedido 2026-12-15)

Idea central: **"si hoy les va bien, es justamente el mejor momento para dar el siguiente paso".**

- Empezar reconociendo algo bueno y cierto del negocio (reseñas, años en el rubro, la zona).
- Nunca decir que algo está mal: hablar de **cómo cambió la forma en que los clientes buscan y
  preguntan** (desde el celular, de noche, por WhatsApp), no de errores del negocio.
- Presentar la mejora como **un paso más**, igual que renovar una habitación o comprar una
  herramienta nueva: mantenerse al día, no arreglar un problema.
- Una sola observación concreta y amable de su web (si tiene), con "por si te sirve".
- Cerrar con una pregunta fácil de contestar y la línea de baja.

Plantillas listas: `docs/outreach/emails-2026-12.md`.

## 5. Bloqueo de hoy y siguiente paso

Esta sesión corre en el entorno "Default", que no deja abrir Yellow Pages ni las webs de los negocios
ni comprobar el registro MX. Por eso hoy no se sumaron prospectos. Para la próxima tanda: abrir una
sesión nueva con el entorno **"empresa-de-marketing"** (acceso abierto) y escribir `/buscador`.
