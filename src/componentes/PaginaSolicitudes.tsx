import { useState } from 'react';
import { filtrarSolicitudes } from '../logica/solicitudes';
import type {
  DatosNuevaSolicitud,
  Equipo,
  EstadoSolicitud,
  Filtros,
  Solicitud,
} from '../tipos';
import { DetalleSolicitud } from './DetalleSolicitud';
import { FiltrosSolicitudes } from './FiltrosSolicitudes';
import { FormularioSolicitud } from './FormularioSolicitud';
import { ListaSolicitudes } from './ListaSolicitudes';

interface Props {
  solicitudes: Solicitud[];
  equipos: Equipo[];
  filtros: Filtros;
  onFiltrar: (filtros: Filtros) => void;
  onCrear: (datos: DatosNuevaSolicitud) => number;
  onMover: (id: number, estado: EstadoSolicitud, nota: string) => void;
}

export function PaginaSolicitudes({
  solicitudes,
  equipos,
  filtros,
  onFiltrar,
  onCrear,
  onMover,
}: Props) {
  const [seleccionadaId, setSeleccionadaId] = useState<number | null>(null);
  const [creando, setCreando] = useState(false);

  const visibles = filtrarSolicitudes(solicitudes, filtros);
  const seleccionada = solicitudes.find((solicitud) => solicitud.id === seleccionadaId);
  const panelAbierto = creando || seleccionada !== undefined;

  function abrirDetalle(id: number) {
    setCreando(false);
    setSeleccionadaId(id);
    subirAlPanel();
  }

  function abrirFormulario() {
    setSeleccionadaId(null);
    setCreando(true);
    subirAlPanel();
  }

  // El panel parte arriba; sin esto, al elegir una fila del final quedaría fuera de la vista.
  function subirAlPanel() {
    window.scrollTo(0, 0);
  }

  function crearYMostrar(datos: DatosNuevaSolicitud) {
    abrirDetalle(onCrear(datos));
  }

  function mostrarPanel() {
    if (creando) {
      return (
        <FormularioSolicitud
          equipos={equipos}
          onCrear={crearYMostrar}
          onCancelar={() => setCreando(false)}
        />
      );
    }
    if (seleccionada) {
      // La key reinicia la nota escrita al pasar a otra solicitud o cambiar de estado.
      return (
        <DetalleSolicitud
          key={`${seleccionada.id}-${seleccionada.estado}`}
          solicitud={seleccionada}
          equipo={equipos.find((equipo) => equipo.id === seleccionada.equipoId)}
          onMover={(estado, nota) => onMover(seleccionada.id, estado, nota)}
          onVolver={() => setSeleccionadaId(null)}
        />
      );
    }
    return <p className="vacio">Elige una solicitud para ver su detalle e historial.</p>;
  }

  return (
    <div className={panelAbierto ? 'solicitudes panel-abierto' : 'solicitudes'}>
      <section className="columna-lista" aria-label="Lista de solicitudes">
        <div className="titulo-pagina">
          <h2>Solicitudes</h2>
          <button type="button" className="boton" onClick={abrirFormulario}>
            Nueva solicitud
          </button>
        </div>
        <FiltrosSolicitudes solicitudes={solicitudes} filtros={filtros} onFiltrar={onFiltrar} />
        <ListaSolicitudes
          solicitudes={visibles}
          seleccionadaId={seleccionadaId}
          onElegir={abrirDetalle}
        />
      </section>
      <section className="columna-panel" aria-label="Detalle">
        {mostrarPanel()}
      </section>
    </div>
  );
}
