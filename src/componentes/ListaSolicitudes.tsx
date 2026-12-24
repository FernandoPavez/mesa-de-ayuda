import { mostrarFecha, NOMBRE_ESTADO, NOMBRE_PRIORIDAD } from '../textos';
import type { Solicitud } from '../tipos';

interface Props {
  solicitudes: Solicitud[];
  seleccionadaId: number | null;
  onElegir: (id: number) => void;
  onLimpiarFiltros: () => void;
}

export function ListaSolicitudes({
  solicitudes,
  seleccionadaId,
  onElegir,
  onLimpiarFiltros,
}: Props) {
  if (solicitudes.length === 0) {
    return (
      <div className="vacio">
        <p>Ninguna solicitud coincide con la búsqueda y los filtros.</p>
        <button type="button" className="boton boton-borde" onClick={onLimpiarFiltros}>
          Limpiar filtros
        </button>
      </div>
    );
  }

  return (
    <ul className="lista">
      {solicitudes.map((solicitud) => (
        <li key={solicitud.id}>
          <button
            id={`solicitud-${solicitud.id}`}
            type="button"
            className="fila"
            aria-current={solicitud.id === seleccionadaId ? 'true' : undefined}
            onClick={() => onElegir(solicitud.id)}
          >
            <span className="fila-titulo">{solicitud.titulo}</span>
            <span className={`estado estado-${solicitud.estado}`}>
              {NOMBRE_ESTADO[solicitud.estado]}
            </span>
            <span className="fila-datos">
              #{solicitud.id}, {solicitud.solicitante}, {mostrarFecha(solicitud.creada)}
            </span>
            <span className={`prioridad prioridad-${solicitud.prioridad}`}>
              Prioridad {NOMBRE_PRIORIDAD[solicitud.prioridad].toLowerCase()}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
