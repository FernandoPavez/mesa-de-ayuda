import { useEffect, useState } from 'react';
import { cargarDatos, guardarDatos } from './datos/almacenamiento';
import { DATOS_DE_EJEMPLO } from './datos/ejemplo';
import { cambiarEstado, crearSolicitud } from './logica/solicitudes';
import type { DatosNuevaSolicitud, EstadoEquipo, EstadoSolicitud } from './tipos';

// Reúne los datos y las acciones. Si algún día hay un servidor, el cambio se hace aquí
// y los componentes quedan igual.
export function useMesaDeAyuda() {
  const [datos, setDatos] = useState(cargarDatos);

  useEffect(() => {
    guardarDatos(datos);
  }, [datos]);

  function agregarSolicitud(nueva: DatosNuevaSolicitud): number {
    const solicitud = crearSolicitud(nueva, datos.solicitudes, new Date().toISOString());
    setDatos({ ...datos, solicitudes: [...datos.solicitudes, solicitud] });
    return solicitud.id;
  }

  function moverSolicitud(id: number, estado: EstadoSolicitud, nota: string): void {
    const fecha = new Date().toISOString();
    const solicitudes = datos.solicitudes.map((solicitud) =>
      solicitud.id === id ? cambiarEstado(solicitud, estado, nota, fecha) : solicitud,
    );
    setDatos({ ...datos, solicitudes });
  }

  function cambiarEstadoEquipo(id: string, estado: EstadoEquipo): void {
    const equipos = datos.equipos.map((equipo) =>
      equipo.id === id ? { ...equipo, estado } : equipo,
    );
    setDatos({ ...datos, equipos });
  }

  function restaurarEjemplo(): void {
    setDatos(DATOS_DE_EJEMPLO);
  }

  return { ...datos, agregarSolicitud, moverSolicitud, cambiarEstadoEquipo, restaurarEjemplo };
}
