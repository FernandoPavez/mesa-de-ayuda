import { describe, expect, it } from 'vitest';
import type { DatosNuevaSolicitud, Filtros, Solicitud } from '../tipos';
import {
  cambiarEstado,
  contarAbiertasDelEquipo,
  crearSolicitud,
  filtrarSolicitudes,
} from './solicitudes';

const FECHA = '2026-12-01T12:00:00.000Z';
const FECHA_POSTERIOR = '2026-12-02T12:00:00.000Z';

const SIN_FILTROS: Filtros = { texto: '', estado: 'todas', prioridad: 'todas' };

const DATOS: DatosNuevaSolicitud = {
  titulo: 'Sin conexión a la red',
  descripcion: 'No carga ninguna página.',
  solicitante: 'Persona de Prueba',
  prioridad: 'alta',
  equipoId: 'NB-01',
};

function solicitudDePrueba(cambios: Partial<Solicitud> = {}): Solicitud {
  return { ...crearSolicitud(DATOS, [], FECHA), ...cambios };
}

describe('crearSolicitud', () => {
  it('parte como nueva, con el primer número y una entrada en el historial', () => {
    const solicitud = crearSolicitud(DATOS, [], FECHA);
    expect(solicitud.id).toBe(1001);
    expect(solicitud.estado).toBe('nueva');
    expect(solicitud.historial).toHaveLength(1);
  });

  it('usa el número que sigue al más alto', () => {
    const existentes = [solicitudDePrueba({ id: 1009 }), solicitudDePrueba({ id: 1002 })];
    expect(crearSolicitud(DATOS, existentes, FECHA).id).toBe(1010);
  });
});

describe('cambiarEstado', () => {
  it('cambia el estado y lo anota sin modificar la solicitud original', () => {
    const original = solicitudDePrueba();
    const cambiada = cambiarEstado(original, 'en_proceso', ' Revisando ', FECHA_POSTERIOR);
    expect(cambiada.estado).toBe('en_proceso');
    expect(cambiada.historial.at(-1)).toEqual({
      fecha: FECHA_POSTERIOR,
      estado: 'en_proceso',
      nota: 'Revisando',
    });
    expect(original.estado).toBe('nueva');
    expect(original.historial).toHaveLength(1);
  });

  it('rechaza un salto que no existe', () => {
    expect(() => cambiarEstado(solicitudDePrueba(), 'cerrada', '', FECHA)).toThrow();
  });

  it('no deja mover una solicitud cerrada', () => {
    const cerrada = solicitudDePrueba({ estado: 'cerrada' });
    expect(() => cambiarEstado(cerrada, 'en_proceso', '', FECHA)).toThrow();
  });

  it('exige escribir la solución para resolver', () => {
    const enProceso = solicitudDePrueba({ estado: 'en_proceso' });
    expect(() => cambiarEstado(enProceso, 'resuelta', '  ', FECHA)).toThrow('solución');
    expect(cambiarEstado(enProceso, 'resuelta', 'Cable cambiado', FECHA).estado).toBe('resuelta');
  });
});

describe('filtrarSolicitudes', () => {
  const antigua = solicitudDePrueba({ id: 1001 });
  const reciente = solicitudDePrueba({
    id: 1002,
    titulo: 'Clave olvidada',
    prioridad: 'baja',
    estado: 'resuelta',
    equipoId: null,
    creada: FECHA_POSTERIOR,
  });
  const solicitudes = [antigua, reciente];

  it('muestra primero la más reciente', () => {
    expect(filtrarSolicitudes(solicitudes, SIN_FILTROS)).toEqual([reciente, antigua]);
  });

  it('busca sin importar tildes ni mayúsculas', () => {
    const resultado = filtrarSolicitudes(solicitudes, { ...SIN_FILTROS, texto: 'CONEXION' });
    expect(resultado).toEqual([antigua]);
  });

  it('encuentra por código de equipo', () => {
    const resultado = filtrarSolicitudes(solicitudes, { ...SIN_FILTROS, texto: 'nb-01' });
    expect(resultado).toEqual([antigua]);
  });

  it('combina estado y prioridad', () => {
    const filtros: Filtros = { texto: '', estado: 'resuelta', prioridad: 'alta' };
    expect(filtrarSolicitudes(solicitudes, filtros)).toEqual([]);
  });
});

describe('contarAbiertasDelEquipo', () => {
  it('no cuenta las resueltas ni las de otro equipo', () => {
    const solicitudes = [
      solicitudDePrueba(),
      solicitudDePrueba({ estado: 'resuelta' }),
      solicitudDePrueba({ equipoId: 'PC-02' }),
    ];
    expect(contarAbiertasDelEquipo(solicitudes, 'NB-01')).toBe(1);
  });
});
