import type { EstadoSolicitud } from '../tipos';

export const ESTADOS: EstadoSolicitud[] = [
  'nueva',
  'en_proceso',
  'en_espera',
  'resuelta',
  'cerrada',
];

// Una solicitud resuelta puede volver a proceso si el problema reaparece.
// Una cerrada ya no se mueve: si falla de nuevo, se crea otra.
const SIGUIENTES: Record<EstadoSolicitud, EstadoSolicitud[]> = {
  nueva: ['en_proceso'],
  en_proceso: ['en_espera', 'resuelta'],
  en_espera: ['en_proceso'],
  resuelta: ['cerrada', 'en_proceso'],
  cerrada: [],
};

export function estadosSiguientes(estado: EstadoSolicitud): EstadoSolicitud[] {
  return SIGUIENTES[estado];
}

export function puedeCambiar(desde: EstadoSolicitud, hacia: EstadoSolicitud): boolean {
  return SIGUIENTES[desde].includes(hacia);
}

// Sin la solución escrita, el próximo caso igual parte de cero.
export function requiereNota(estado: EstadoSolicitud): boolean {
  return estado === 'resuelta';
}

export function estaAbierta(estado: EstadoSolicitud): boolean {
  return estado !== 'resuelta' && estado !== 'cerrada';
}
