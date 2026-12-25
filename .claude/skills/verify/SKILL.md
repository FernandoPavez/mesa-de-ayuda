---
name: verify
description: Comprueba un cambio de Mesa de ayuda con las pruebas y la página abierta. Úsala después de cambiar código y antes de decir que está listo.
---

# Comprobar Mesa de ayuda

La meta es usar la página como la usaría alguien de soporte y tratar de romperla. Que las pruebas pasen no basta.

## 1. Pruebas y compilación

Con las dependencias instaladas (`npm ci`):

```
npm test
npm run lint
npm run build
```

## 2. Usar la página

Ejecuta `npm run dev`, abre la dirección que aparece y recorre lo que toque tu cambio:

1. Crear una solicitud y encontrarla primera en la lista.
2. Pasarla a en proceso y marcarla como resuelta. Sin la solución escrita, la página lo impide y lo explica.
3. Buscar sin tildes, y combinar estado con prioridad.
4. En **Equipos**, abrir las solicitudes de un equipo.
5. Recargar: los cambios deben seguir ahí.
6. **Restaurar datos de ejemplo** y confirmar.

Mira la página con ancho de celular y de escritorio, y recórrela con el teclado.

## 3. Tratar de romperlo

- Una solución con solo espacios.
- Una solicitud cerrada: no debe poder moverse.
- Textos muy largos en el título y la descripción.
- Escribir un borrador, ir a **Equipos** y volver: no debe perderse.

Si encuentras un error, agrega una prueba que falle, corrígelo y vuelve al paso 1.

## 4. Contar el resultado

Qué cambió, qué probaste y qué viste, con una captura si cambió algo visible, y qué falta probar. No publiques.
