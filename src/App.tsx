import { useState } from 'react';
import { PaginaEquipos } from './componentes/PaginaEquipos';
import { PaginaSolicitudes } from './componentes/PaginaSolicitudes';
import { SIN_FILTROS, SOLICITUD_VACIA } from './tipos';
import { useMesaDeAyuda } from './useMesaDeAyuda';

type Pagina = 'solicitudes' | 'equipos';

export default function App() {
  const mesa = useMesaDeAyuda();
  const [pagina, setPagina] = useState<Pagina>('solicitudes');
  // Los filtros viven aquí porque la página de equipos también los usa.
  const [filtros, setFiltros] = useState(SIN_FILTROS);
  // El borrador también, para no perder lo escrito al ir a consultar un equipo.
  const [borrador, setBorrador] = useState(SOLICITUD_VACIA);

  function verSolicitudesDelEquipo(equipoId: string) {
    setFiltros({ ...SIN_FILTROS, texto: equipoId });
    setPagina('solicitudes');
  }

  function confirmarRestauracion() {
    if (window.confirm('Se borrarán tus cambios y volverán los datos de ejemplo. ¿Continuar?')) {
      mesa.restaurarEjemplo();
      setFiltros(SIN_FILTROS);
    }
  }

  return (
    <>
      <header className="cabecera">
        <h1>Mesa de ayuda</h1>
        <nav aria-label="Principal">
          <button
            type="button"
            aria-current={pagina === 'solicitudes' ? 'page' : undefined}
            onClick={() => setPagina('solicitudes')}
          >
            Solicitudes
          </button>
          <button
            type="button"
            aria-current={pagina === 'equipos' ? 'page' : undefined}
            onClick={() => setPagina('equipos')}
          >
            Equipos
          </button>
        </nav>
      </header>

      <main>
        {pagina === 'solicitudes' ? (
          <PaginaSolicitudes
            solicitudes={mesa.solicitudes}
            equipos={mesa.equipos}
            filtros={filtros}
            borrador={borrador}
            onFiltrar={setFiltros}
            onEditarBorrador={setBorrador}
            onCrear={mesa.agregarSolicitud}
            onMover={mesa.moverSolicitud}
          />
        ) : (
          <PaginaEquipos
            equipos={mesa.equipos}
            solicitudes={mesa.solicitudes}
            onCambiarEstado={mesa.cambiarEstadoEquipo}
            onVerSolicitudes={verSolicitudesDelEquipo}
          />
        )}
      </main>

      <footer className="pie">
        <p>Demostración con datos ficticios. Tus cambios se guardan solo en este navegador.</p>
        <button type="button" className="boton-texto" onClick={confirmarRestauracion}>
          Restaurar datos de ejemplo
        </button>
      </footer>
    </>
  );
}
