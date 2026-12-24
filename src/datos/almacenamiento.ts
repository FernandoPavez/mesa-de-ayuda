import type { DatosMesa } from '../tipos';
import { DATOS_DE_EJEMPLO } from './ejemplo';

const CLAVE = 'mesa-de-ayuda';

export function cargarDatos(): DatosMesa {
  try {
    const guardado = localStorage.getItem(CLAVE);
    if (guardado === null) {
      return DATOS_DE_EJEMPLO;
    }
    const datos = JSON.parse(guardado);
    const tieneListas = Array.isArray(datos?.solicitudes) && Array.isArray(datos?.equipos);
    return tieneListas ? datos : DATOS_DE_EJEMPLO;
  } catch {
    // El navegador puede bloquear localStorage o tener un texto dañado.
    return DATOS_DE_EJEMPLO;
  }
}

export function guardarDatos(datos: DatosMesa): void {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(datos));
  } catch {
    // Sin espacio o sin permiso, la página sigue funcionando hasta que se recargue.
  }
}
