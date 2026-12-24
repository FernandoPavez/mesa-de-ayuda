import { useEffect, useRef, useState } from 'react';
import { estadosSiguientes, requiereNota } from '../logica/estados';
import { ACCION_ESTADO, mostrarFecha, NOMBRE_ESTADO, NOMBRE_PRIORIDAD } from '../textos';
import type { Equipo, EstadoSolicitud, Solicitud } from '../tipos';

interface Props {
  solicitud: Solicitud;
  equipo: Equipo | undefined;
  onMover: (estado: EstadoSolicitud, nota: string) => void;
  onVolver: () => void;
}

export function DetalleSolicitud({ solicitud, equipo, onMover, onVolver }: Props) {
  const [nota, setNota] = useState('');
  const [error, setError] = useState('');
  const titulo = useRef<HTMLHeadingElement>(null);
  const campoNota = useRef<HTMLTextAreaElement>(null);
  const siguientes = estadosSiguientes(solicitud.estado);
  const pideSolucion = siguientes.some(requiereNota);

  // Quien usa teclado o lector de pantalla sigue desde el detalle que acaba de abrir.
  useEffect(() => {
    titulo.current?.focus({ preventScroll: true });
  }, []);

  function intentarMover(estado: EstadoSolicitud) {
    if (requiereNota(estado) && nota.trim() === '') {
      setError('Escribe la solución antes de marcarla como resuelta.');
      campoNota.current?.focus();
      return;
    }
    onMover(estado, nota);
  }

  function escribirNota(texto: string) {
    setNota(texto);
    setError('');
  }

  return (
    <article className="detalle">
      <button type="button" className="boton-texto volver" onClick={onVolver}>
        Volver a la lista
      </button>
      <p className="numero">Solicitud #{solicitud.id}</p>
      <h2 ref={titulo} tabIndex={-1}>
        {solicitud.titulo}
      </h2>
      <p>{solicitud.descripcion}</p>

      <dl className="ficha">
        <div>
          <dt>Estado</dt>
          <dd>
            <span className={`estado estado-${solicitud.estado}`}>
              {NOMBRE_ESTADO[solicitud.estado]}
            </span>
          </dd>
        </div>
        <div>
          <dt>Prioridad</dt>
          <dd>{NOMBRE_PRIORIDAD[solicitud.prioridad]}</dd>
        </div>
        <div>
          <dt>Solicitante</dt>
          <dd>{solicitud.solicitante}</dd>
        </div>
        <div>
          <dt>Equipo</dt>
          <dd>{equipo ? `${equipo.id}, ${equipo.tipo} ${equipo.modelo}` : 'Sin equipo'}</dd>
        </div>
      </dl>

      {siguientes.length > 0 ? (
        <div className="cambio-estado">
          <label>
            {pideSolucion ? 'Nota o solución' : 'Nota (opcional)'}
            <textarea
              ref={campoNota}
              rows={3}
              value={nota}
              aria-invalid={error !== ''}
              aria-describedby={pideSolucion ? 'ayuda-nota' : undefined}
              onChange={(evento) => escribirNota(evento.target.value)}
            />
          </label>
          {pideSolucion && (
            <p id="ayuda-nota" className={error ? 'error' : 'ayuda'}>
              {error || 'Para marcarla como resuelta, escribe la solución.'}
            </p>
          )}
          <div className="acciones">
            {siguientes.map((estado) => (
              <button
                key={estado}
                type="button"
                className="boton boton-borde"
                onClick={() => intentarMover(estado)}
              >
                {ACCION_ESTADO[estado]}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <p className="aviso">Está cerrada. Si el problema vuelve, crea otra solicitud.</p>
      )}

      <h3>Historial</h3>
      <ol className="historial">
        {solicitud.historial.toReversed().map((entrada) => (
          <li key={entrada.fecha}>
            <strong>{NOMBRE_ESTADO[entrada.estado]}</strong>
            <time dateTime={entrada.fecha}>{mostrarFecha(entrada.fecha)}</time>
            {entrada.nota && <p>{entrada.nota}</p>}
          </li>
        ))}
      </ol>
    </article>
  );
}
