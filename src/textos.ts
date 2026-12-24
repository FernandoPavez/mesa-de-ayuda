import type { EstadoEquipo, EstadoSolicitud, Prioridad } from './tipos';

export const NOMBRE_ESTADO: Record<EstadoSolicitud, string> = {
  nueva: 'Nueva',
  en_proceso: 'En proceso',
  en_espera: 'En espera',
  resuelta: 'Resuelta',
  cerrada: 'Cerrada',
};

// Texto del botón que lleva a cada estado.
export const ACCION_ESTADO: Record<EstadoSolicitud, string> = {
  nueva: 'Marcar como nueva',
  en_proceso: 'Poner en proceso',
  en_espera: 'Dejar en espera',
  resuelta: 'Marcar como resuelta',
  cerrada: 'Cerrar solicitud',
};

export const NOMBRE_PRIORIDAD: Record<Prioridad, string> = {
  alta: 'Alta',
  media: 'Media',
  baja: 'Baja',
};

export const NOMBRE_ESTADO_EQUIPO: Record<EstadoEquipo, string> = {
  operativo: 'Operativo',
  en_reparacion: 'En reparación',
  de_baja: 'De baja',
};

const formatoFecha = new Intl.DateTimeFormat('es-CL', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

export function mostrarFecha(fecha: string): string {
  return formatoFecha.format(new Date(fecha));
}
