import type {
  DatosNuevaSolicitud,
  EstadoSolicitud,
  Filtros,
  Solicitud,
} from '../tipos';
import { estaAbierta, puedeCambiar, requiereNota } from './estados';

const PRIMER_NUMERO = 1001;

export function crearSolicitud(
  datos: DatosNuevaSolicitud,
  existentes: Solicitud[],
  fecha: string,
): Solicitud {
  return {
    ...datos,
    id: siguienteNumero(existentes),
    estado: 'nueva',
    creada: fecha,
    historial: [{ fecha, estado: 'nueva', nota: 'Solicitud creada.' }],
  };
}

function siguienteNumero(solicitudes: Solicitud[]): number {
  const numeros = solicitudes.map((solicitud) => solicitud.id);
  return Math.max(PRIMER_NUMERO - 1, ...numeros) + 1;
}

export function cambiarEstado(
  solicitud: Solicitud,
  nuevoEstado: EstadoSolicitud,
  nota: string,
  fecha: string,
): Solicitud {
  if (!puedeCambiar(solicitud.estado, nuevoEstado)) {
    throw new Error(`No se puede pasar de ${solicitud.estado} a ${nuevoEstado}.`);
  }
  if (requiereNota(nuevoEstado) && nota.trim() === '') {
    throw new Error('Falta escribir la solución.');
  }

  const entrada = { fecha, estado: nuevoEstado, nota: nota.trim() };
  return {
    ...solicitud,
    estado: nuevoEstado,
    historial: [...solicitud.historial, entrada],
  };
}

export function filtrarSolicitudes(solicitudes: Solicitud[], filtros: Filtros): Solicitud[] {
  return solicitudes
    .filter((solicitud) => filtros.estado === 'todas' || solicitud.estado === filtros.estado)
    .filter(
      (solicitud) => filtros.prioridad === 'todas' || solicitud.prioridad === filtros.prioridad,
    )
    .filter((solicitud) => contieneTexto(solicitud, filtros.texto))
    .sort((a, b) => b.creada.localeCompare(a.creada));
}

function contieneTexto(solicitud: Solicitud, texto: string): boolean {
  const campos = [
    String(solicitud.id),
    solicitud.titulo,
    solicitud.solicitante,
    solicitud.equipoId ?? '',
  ];
  return simplificar(campos.join(' ')).includes(simplificar(texto.trim()));
}

// Permite encontrar "conexión" escribiendo "conexion".
function simplificar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

export function contarPorEstado(solicitudes: Solicitud[], estado: EstadoSolicitud): number {
  return solicitudes.filter((solicitud) => solicitud.estado === estado).length;
}

export function contarAbiertasDelEquipo(solicitudes: Solicitud[], equipoId: string): number {
  return solicitudes.filter(
    (solicitud) => solicitud.equipoId === equipoId && estaAbierta(solicitud.estado),
  ).length;
}
