# Seguridad — Ceibo Works

Revisión del 2026-11-29. Objetivo: que nadie pueda entrar a las cuentas ni gastar con nuestras claves.

## Estado verificado

- **Código e historial de Git (61 commits):** sin claves, tokens ni contraseñas. Revisado con patrones de
  Google, GitHub, Stripe, AWS, ElevenLabs, Vercel, Neon y claves privadas.
- **Dependencias:** `npm audit` sin vulnerabilidades en `agency`, `template`, `template-inmobiliaria` y
  `template-gimnasio`.
- **`.gitignore`:** excluye `.env*`, `*.pem`, `*.key` y `data/` (datos de prospectos).
- **Claude Code:** `.claude/settings.json` le prohíbe leer `.env`, `*.pem` y `*.key`.
- **Claves de APIs:** guardadas como *network secrets* del entorno en la nube (cifradas; el proxy las agrega
  a cada pedido; nunca están en el código ni en el chat):
  - ElevenLabs (`api.elevenlabs.io`): clave restringida a Text to Speech.
  - Google Places (`places.googleapis.com`): en carga.
- **Colaboradores de GitHub:** solo Tomas (admin).
- **Webs publicadas:** estáticas, sin base de datos ni formularios que guarden datos; las demos tienen
  `noindex` y URL no adivinable.

## Protección agregada

- `.githooks/pre-commit`: bloquea un commit que agregue un `.env`, una clave privada o algo con forma de
  clave o contraseña. Activarlo una vez en cada copia del repo:

  ```bash
  git config core.hooksPath .githooks
  ```

## Pendiente (solo lo puede hacer Tomas desde sus cuentas)

1. **Repositorio privado.** Hoy es **público**: cualquiera ve precios, estrategia y herramientas.
   GitHub → repo → Settings → General → Danger Zone → Change visibility → Private.
   Vercel sigue publicando igual (usa la app de GitHub ya instalada).
2. **Verificación en dos pasos (2FA)** con app o llave de acceso (no SMS) en: GitHub, Google (cuenta
   personal y ceiboworks@gmail.com), Vercel, ElevenLabs, Metricool, Claude, Payoneer y PayPal.
   Guardar los códigos de recuperación fuera de la computadora.
3. **Topes de gasto en cada servicio que cobra por uso:**
   - Google Cloud: clave restringida solo a Places API (New), cuota diaria (~30 búsquedas) y alerta de
     presupuesto de US$ 1.
   - ElevenLabs: límite de créditos en la propia clave (Settings → API keys → editar → límite).
   - Vercel: Settings → Billing → Spend Management: monto máximo y "pausar proyectos" al llegar.
4. **Tarjeta para servicios:** usar una tarjeta virtual o de débito con poco saldo solo para estas
   suscripciones, no la tarjeta principal.
5. **Apps conectadas:** GitHub → Settings → Applications (y Personal access tokens). Dejar solo las que
   se usan (Claude, Vercel). Lo mismo en Google → Seguridad → Apps de terceros.
6. **Demos de prospectos:** borrar el proyecto de Vercel a los 30 días sin respuesta (regla del CLAUDE.md).

## Reglas de siempre

- Nunca pegar una clave en el chat, en un mail ni en un archivo del repo. Se cargan en el entorno en la
  nube (Editar → Network secrets) o en los secretos de Vercel/GitHub de cada cliente.
- Si una clave se filtra: revocarla en el servicio, crear una nueva y cargarla de nuevo. No alcanza con
  borrarla del código: queda en el historial.
- Cada cliente con su propio proyecto de Vercel y sus propias claves (CLAUDE.md, regla 4).
- Antes de instalar un paquete, plugin o servidor MCP: revisar código, licencia, permisos y versión.
