import { useState } from 'react';
import { flushSync } from 'react-dom';
import { filtrarSolicitudes } from '../logica/solicitudes';
import { NOMBRE_ESTADO } from '../textos';
import {
  SIN_FILTROS,
  SOLICITUD_VACIA,
  type DatosNuevaSolicitud,
  type Equipo,
  type EstadoSolicitud,
  type Filtros,
  type Solicitud,
} from '../tipos';
import { DetalleSolicitud } from './DetalleSolicitud';
import { FiltrosSolicitudes } from './FiltrosSolicitudes';
import { FormularioSolicitud } from './FormularioSolicitud';
import { ListaSolicitudes } from './ListaSolicitudes';

interface Props {
  solicitudes: Solicitud[];
  equipos: Equipo[];
  filtros: Filtros;
  borrador: DatosNuevaSolicitud;
  onFiltrar: (filtros: Filtros) => void;
  onEditarBorrador: (borrador: DatosNuevaSolicitud) => void;
  onCrear: (datos: DatosNuevaSolicitud) => number;
  onMover: (id: number, estado: EstadoSolicitud, nota: string) => void;
}

export function PaginaSolicitudes({
  solicitudes,
  equipos,
  filtros,
  borrador,
  onFiltrar,
  onEditarBorrador,
  onCrear,
  onMover,
}: Props) {
  const [seleccionadaId, setSeleccionadaId] = useState<number | null>(null);
  const [creando, setCreando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const visibles = filtrarSolicitudes(solicitudes, filtros);
  const seleccionada = solicitudes.find((solicitud) => solicitud.id === seleccionadaId);
  const panelAbierto = creando || seleccionada !== undefined;

  function abrirDetalle(id: number) {
    setMensaje('');
    setCreando(false);
    setSeleccionadaId(id);
    subirAlPanel();
  }

  function abrirFormulario() {
    setMensaje('');
    setSeleccionadaId(null);
    setCreando(true);
    subirAlPanel();
  }

  // El panel parte arriba; sin esto, al elegir una fila del final quedaría fuera de la vista.
  function subirAlPanel() {
    window.scrollTo(0, 0);
  }

  function crearYMostrar(datos: DatosNuevaSolicitud) {
    const id = onCrear(datos);
    onEditarBorrador(SOLICITUD_VACIA);
    abrirDetalle(id);
    setMensaje(`Solicitud #${id} creada.`);
  }

  function moverYAvisar(id: number, estado: EstadoSolicitud, nota: string) {
    onMover(id, estado, nota);
    setMensaje(`Cambio guardado. Estado actual: ${NOMBRE_ESTADO[estado].toLowerCase()}.`);
  }

  // En celular la lista está oculta mientras el panel está abierto. flushSync la muestra
  // de inmediato, porque un elemento oculto no puede recibir el foco.
  function cerrarPanel(idDelFoco: string) {
    flushSync(() => {
      setMensaje('');
      setSeleccionadaId(null);
      setCreando(false);
    });
    document.getElementById(idDelFoco)?.focus();
  }

  function cancelarFormulario() {
    onEditarBorrador(SOLICITUD_VACIA);
    cerrarPanel('boton-nueva');
  }

  function mostrarPanel() {
    if (creando) {
      return (
        <FormularioSolicitud
          equipos={equipos}
          datos={borrador}
          onEditar={onEditarBorrador}
          onCrear={crearYMostrar}
          onCancelar={cancelarFormulario}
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
          onMover={(estado, nota) => moverYAvisar(seleccionada.id, estado, nota)}
          onVolver={() => cerrarPanel(`solicitud-${seleccionada.id}`)}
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
          <button id="boton-nueva" type="button" className="boton" onClick={abrirFormulario}>
            Nueva solicitud
          </button>
        </div>
        <FiltrosSolicitudes solicitudes={solicitudes} filtros={filtros} onFiltrar={onFiltrar} />
        <ListaSolicitudes
          solicitudes={visibles}
          seleccionadaId={seleccionadaId}
          onElegir={abrirDetalle}
          onLimpiarFiltros={() => onFiltrar(SIN_FILTROS)}
        />
      </section>
      <section className="columna-panel" aria-label="Detalle">
        <p className="mensaje" role="status">
          {mensaje}
        </p>
        {mostrarPanel()}
      </section>
    </div>
  );
}
