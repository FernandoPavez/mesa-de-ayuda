# Seguridad (borrador)

## Qué es y qué no es

Es una demostración sin servidor. Cloudflare entrega archivos y cada navegador guarda sus propios datos en `localStorage`. No hay cuentas, claves ni información compartida.

## Reglas

- No pidas ni guardes datos personales reales.
- No agregues claves al código: todo lo que llega al navegador se puede leer.
- Muestra los textos de la persona como texto, nunca como HTML.
- Una librería nueva necesita una razón y una revisión.

## Si algún día tiene servidor

El 25-12-2026 no había una decisión tomada sobre tener servidor. Mientras tanto, se queda como está.

Hará falta decidir antes quién puede entrar, qué ve cada persona, dónde se guardan los datos y por cuánto tiempo. Esta versión no resuelve nada de eso.
