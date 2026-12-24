import { useState, type FormEvent } from 'react';
import { NOMBRE_PRIORIDAD } from '../textos';
import type { DatosNuevaSolicitud, Equipo, Prioridad } from '../tipos';

interface Props {
  equipos: Equipo[];
  onCrear: (datos: DatosNuevaSolicitud) => void;
  onCancelar: () => void;
}

const FORMULARIO_VACIO: DatosNuevaSolicitud = {
  titulo: '',
  descripcion: '',
  solicitante: '',
  prioridad: 'media',
  equipoId: null,
};

export function FormularioSolicitud({ equipos, onCrear, onCancelar }: Props) {
  const [datos, setDatos] = useState(FORMULARIO_VACIO);
  const [error, setError] = useState('');
  const equiposEnUso = equipos.filter((equipo) => equipo.estado !== 'de_baja');

  function enviar(evento: FormEvent) {
    evento.preventDefault();
    const limpios = {
      ...datos,
      titulo: datos.titulo.trim(),
      descripcion: datos.descripcion.trim(),
      solicitante: datos.solicitante.trim(),
    };
    // El navegador ya exige los campos, pero acepta uno que solo tenga espacios.
    if (!limpios.titulo || !limpios.descripcion || !limpios.solicitante) {
      setError('Completa el título, la descripción y quién la solicita.');
      return;
    }
    onCrear(limpios);
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <h2>Nueva solicitud</h2>
      <label>
        Título
        <input
          required
          maxLength={80}
          value={datos.titulo}
          onChange={(evento) => setDatos({ ...datos, titulo: evento.target.value })}
        />
      </label>
      <label>
        Descripción
        <textarea
          required
          rows={4}
          value={datos.descripcion}
          onChange={(evento) => setDatos({ ...datos, descripcion: evento.target.value })}
        />
      </label>
      <label>
        Quién la solicita
        <input
          required
          maxLength={60}
          value={datos.solicitante}
          onChange={(evento) => setDatos({ ...datos, solicitante: evento.target.value })}
        />
      </label>
      <label>
        Prioridad
        <select
          value={datos.prioridad}
          onChange={(evento) =>
            setDatos({ ...datos, prioridad: evento.target.value as Prioridad })
          }
        >
          {Object.entries(NOMBRE_PRIORIDAD).map(([prioridad, nombre]) => (
            <option key={prioridad} value={prioridad}>
              {nombre}
            </option>
          ))}
        </select>
      </label>
      <label>
        Equipo
        <select
          value={datos.equipoId ?? ''}
          onChange={(evento) => setDatos({ ...datos, equipoId: evento.target.value || null })}
        >
          <option value="">Sin equipo</option>
          {equiposEnUso.map((equipo) => (
            <option key={equipo.id} value={equipo.id}>
              {equipo.id}, {equipo.tipo} de {equipo.area}
            </option>
          ))}
        </select>
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <div className="acciones">
        <button type="submit" className="boton">
          Crear solicitud
        </button>
        <button type="button" className="boton boton-borde" onClick={onCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
