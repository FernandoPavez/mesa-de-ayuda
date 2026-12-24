# Mesa de ayuda

Aplicación web para registrar solicitudes de soporte, seguir su estado y relacionarlas con equipos. Es un proyecto personal de portafolio y todos los datos son ficticios.

Puedes probarla en https://mesa-de-ayuda.fernandopavez.workers.dev.

## Qué hace

- Crea solicitudes con prioridad y, si corresponde, un equipo asociado.
- Las filtra por estado, prioridad o texto.
- Cambia su estado según reglas y guarda cada cambio en un historial.
- Muestra los equipos, su estado y cuántas solicitudes abiertas tiene cada uno.

## Cómo se levanta

Necesita Node.js.

```
npm install
npm run dev
```

Otros comandos: `npm test` ejecuta las pruebas, `npm run lint` revisa el código y `npm run build` deja la versión publicable en `dist`.

## Publicación en Cloudflare

El proyecto está preparado para Cloudflare Workers, que sirve la carpeta `dist` como archivos estáticos. La configuración está en `wrangler.jsonc`.

Para probar en el computador lo mismo que se subiría:

```
npm run build
npx wrangler dev
```

Para publicar hay que iniciar sesión con `npx wrangler login`, compilar y ejecutar `npx wrangler deploy`. Ese último comando deja la página visible en internet.

## Cómo está ordenado

| Archivo o carpeta | Qué contiene |
| --- | --- |
| `src/tipos.ts` | La forma de los datos |
| `src/logica` | Las reglas, sin React, y sus pruebas |
| `src/datos` | Los datos de ejemplo y el guardado en el navegador |
| `src/useMesaDeAyuda.ts` | El estado de la aplicación y sus acciones |
| `src/componentes` | Lo que se ve en pantalla |

Cuando alguien cambia un estado, `DetalleSolicitud` avisa a `useMesaDeAyuda`, que llama a `cambiarEstado`. Esa función devuelve una solicitud nueva, React vuelve a dibujar y los datos se guardan.

## Estados

| Desde | Puede pasar a |
| --- | --- |
| Nueva | En proceso |
| En proceso | En espera o resuelta |
| En espera | En proceso |
| Resuelta | Cerrada, o en proceso si el problema vuelve |
| Cerrada | Ninguno |

Para resolver una solicitud hay que escribir la solución.

## Decisiones

- **Las reglas están separadas de React.** Así se prueban sin abrir un navegador.
- **Los estados son tipos de TypeScript.** Un estado mal escrito no compila.
- **Los datos se guardan en `localStorage`.** Evita un servidor en esta versión, pero cada navegador ve solo sus propios datos.
- **No usa librerías de rutas, estado ni componentes.** Con dos páginas, React alcanza.

## Límites

No tiene usuarios, permisos ni base de datos compartida. Para usarla en un equipo real harían falta los tres.
