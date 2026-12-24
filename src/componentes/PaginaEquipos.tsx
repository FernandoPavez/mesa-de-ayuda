import { contarAbiertasDelEquipo } from '../logica/solicitudes';
import { NOMBRE_ESTADO_EQUIPO } from '../textos';
import type { Equipo, EstadoEquipo, Solicitud } from '../tipos';

interface Props {
  equipos: Equipo[];
  solicitudes: Solicitud[];
  onCambiarEstado: (id: string, estado: EstadoEquipo) => void;
  onVerSolicitudes: (equipoId: string) => void;
}

export function PaginaEquipos({ equipos, solicitudes, onCambiarEstado, onVerSolicitudes }: Props) {
  return (
    <section className="equipos">
      <h2>Equipos</h2>
      <div className="tabla-con-desplazamiento">
        <table>
          <thead>
            <tr>
              <th scope="col">Código</th>
              <th scope="col">Equipo</th>
              <th scope="col">Responsable</th>
              <th scope="col">Área</th>
              <th scope="col">Estado</th>
              <th scope="col">Solicitudes abiertas</th>
            </tr>
          </thead>
          <tbody>
            {equipos.map((equipo) => (
              <tr key={equipo.id}>
                <th scope="row">{equipo.id}</th>
                <td>
                  {equipo.tipo} {equipo.modelo}
                </td>
                <td>{equipo.responsable}</td>
                <td>{equipo.area}</td>
                <td>
                  <select
                    aria-label={`Estado de ${equipo.id}`}
                    value={equipo.estado}
                    onChange={(evento) =>
                      onCambiarEstado(equipo.id, evento.target.value as EstadoEquipo)
                    }
                  >
                    {Object.entries(NOMBRE_ESTADO_EQUIPO).map(([estado, nombre]) => (
                      <option key={estado} value={estado}>
                        {nombre}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  {contarAbiertasDelEquipo(solicitudes, equipo.id)}{' '}
                  <button
                    type="button"
                    className="boton-texto"
                    aria-label={`Ver todas las solicitudes de ${equipo.id}`}
                    onClick={() => onVerSolicitudes(equipo.id)}
                  >
                    Ver todas
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
