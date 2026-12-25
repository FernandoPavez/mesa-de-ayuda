# Mesa de ayuda

Aplicación web de portafolio para registrar solicitudes de soporte. El README explica qué hace, cómo está ordenada y sus reglas de estados.

## Antes de decir que algo está listo

Sigue la guía `verify` (`.claude/skills/verify/SKILL.md`). Cuenta qué probaste, qué viste y qué no pudiste probar.

## Principios

Antes de decidir algo de producto, diseño o seguridad, lee `docs/PRODUCT.md`, `docs/DESIGN.md` o `docs/SECURITY.md`. Las preguntas abiertas se le hacen a Fernando.

## Cuidados

- Todos los datos son ficticios. No agregues nombres, correos ni equipos reales.
- Las reglas van en `src/logica`, sin React, con su prueba.
- No agregues librerías sin preguntar.
- `npx wrangler deploy` publica la página. Pide permiso cada vez.

## Antes de publicar

Cuando el cambio esté probado, sugiere una revisión con `/code-review medium` y corrige lo importante. Publicar siempre espera el sí de Fernando.
