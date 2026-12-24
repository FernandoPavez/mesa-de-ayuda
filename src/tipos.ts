export type EstadoSolicitud = 'nueva' | 'en_proceso' | 'en_espera' | 'resuelta' | 'cerrada';

export type Prioridad = 'alta' | 'media' | 'baja';

export type EstadoEquipo = 'operativo' | 'en_reparacion' | 'de_baja';

export interface EntradaHistorial {
  fecha: string;
  estado: EstadoSolicitud;
  nota: string;
}

export interface Solicitud {
  id: number;
  titulo: string;
  descripcion: string;
  solicitante: string;
  prioridad: Prioridad;
  estado: EstadoSolicitud;
  // Hay solicitudes sin equipo, por ejemplo una clave olvidada.
  equipoId: string | null;
  creada: string;
  historial: EntradaHistorial[];
}

export interface Equipo {
  id: string;
  tipo: string;
  modelo: string;
  responsable: string;
  area: string;
  estado: EstadoEquipo;
}

export interface DatosMesa {
  solicitudes: Solicitud[];
  equipos: Equipo[];
}

export interface DatosNuevaSolicitud {
  titulo: string;
  descripcion: string;
  solicitante: string;
  prioridad: Prioridad;
  equipoId: string | null;
}

export interface Filtros {
  texto: string;
  estado: EstadoSolicitud | 'todas';
  prioridad: Prioridad | 'todas';
}

export const SIN_FILTROS: Filtros = { texto: '', estado: 'todas', prioridad: 'todas' };

export const SOLICITUD_VACIA: DatosNuevaSolicitud = {
  titulo: '',
  descripcion: '',
  solicitante: '',
  prioridad: 'media',
  equipoId: null,
};
