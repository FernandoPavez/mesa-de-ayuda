import { ESTADOS } from '../logica/estados';
import { contarPorEstado } from '../logica/solicitudes';
import { NOMBRE_ESTADO, NOMBRE_PRIORIDAD } from '../textos';
import type { Filtros, Solicitud } from '../tipos';

interface Props {
  solicitudes: Solicitud[];
  filtros: Filtros;
  onFiltrar: (filtros: Filtros) => void;
}

export function FiltrosSolicitudes({ solicitudes, filtros, onFiltrar }: Props) {
  return (
    <div className="filtros">
      <div className="filtro-estado" role="group" aria-label="Filtrar por estado">
        <button
          type="button"
          aria-pressed={filtros.estado === 'todas'}
          onClick={() => onFiltrar({ ...filtros, estado: 'todas' })}
        >
          Todas <span>{solicitudes.length}</span>
        </button>
        {ESTADOS.map((estado) => (
          <button
            key={estado}
            type="button"
            aria-pressed={filtros.estado === estado}
            onClick={() => onFiltrar({ ...filtros, estado })}
          >
            {NOMBRE_ESTADO[estado]} <span>{contarPorEstado(solicitudes, estado)}</span>
          </button>
        ))}
      </div>
      <div className="filtro-campos">
        <label>
          Buscar
          <input
            type="search"
            placeholder="Número, título, persona o equipo"
            value={filtros.texto}
            onChange={(evento) => onFiltrar({ ...filtros, texto: evento.target.value })}
          />
        </label>
        <label>
          Prioridad
          <select
            value={filtros.prioridad}
            onChange={(evento) =>
              onFiltrar({ ...filtros, prioridad: evento.target.value as Filtros['prioridad'] })
            }
          >
            <option value="todas">Todas</option>
            {Object.entries(NOMBRE_PRIORIDAD).map(([prioridad, nombre]) => (
              <option key={prioridad} value={prioridad}>
                {nombre}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
