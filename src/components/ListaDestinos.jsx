import { useEffect, useState } from 'react';
import '../styles/destinos.css';

const API_URL = import.meta.env.PUBLIC_API_URL;
const response = await fetch(`${apiUrl}/api/destinos`);

export default function ListaDestinos() {
  const [destinos, setDestinos] = useState([]);
  const [regiones, setRegiones] = useState([]);
  const [paises, setPaises] = useState([]);

  const [buscar, setBuscar] = useState('');
  const [region, setRegion] = useState('');
  const [pais, setPais] = useState('');
  const [orden, setOrden] = useState('popularidad');

  const [pagina, setPagina] = useState(1);
  const [paginacion, setPaginacion] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
    hasNextPage: false,
    hasPreviousPage: false
  });

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  // Cargar las opciones de los filtros
  useEffect(() => {
    async function cargarOpciones() {
      try {
        const respuesta = await fetch(
          `${API_URL}/destinos?page=1&limit=100`
        );

        if (!respuesta.ok) {
          throw new Error('No se pudieron cargar las opciones de filtros.');
        }

        const resultado = await respuesta.json();
        const lista = resultado.data || [];

        const regionesUnicas = [
          ...new Set(lista.map((d) => d.region).filter(Boolean))
        ];

        const paisesUnicos = [
          ...new Set(lista.map((d) => d.pais).filter(Boolean))
        ];

        setRegiones(regionesUnicas);
        setPaises(paisesUnicos);
      } catch (err) {
        console.error('Error al cargar filtros:', err);
      }
    }

    cargarOpciones();
  }, []);

  // Cargar destinos cuando cambien los filtros o la página
  useEffect(() => {
    const controlador = new AbortController();

    async function cargarDestinos() {
      try {
        setCargando(true);
        setError('');

        const parametros = new URLSearchParams({
          buscar,
          region,
          pais,
          orden,
          page: String(pagina),
          limit: '6'
        });

        const respuesta = await fetch(
          `${API_URL}/destinos?${parametros.toString()}`,
          { signal: controlador.signal }
        );

        if (!respuesta.ok) {
          throw new Error('No se pudieron obtener los destinos.');
        }

        const resultado = await respuesta.json();

        setDestinos(resultado.data || []);

        const datosPaginacion =
          resultado['paginación'] || resultado.paginacion || {};

        setPaginacion({
          page: datosPaginacion.page || pagina,
          totalPages: datosPaginacion.totalPages || 1,
          total: datosPaginacion.total || 0,
          hasNextPage: Boolean(datosPaginacion.hasNextPage),
          hasPreviousPage: Boolean(datosPaginacion.hasPreviousPage)
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Ha ocurrido un error inesperado.');
          setDestinos([]);
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    }

    cargarDestinos();

    return () => controlador.abort();
  }, [buscar, region, pais, orden, pagina]);

  function cambiarFiltro(setter, valor) {
    setter(valor);
    setPagina(1);
  }

  return (
    <section className="catalogo container">
      <div className="catalogo-intro">
        <span className="etiqueta">NUESTROS DESTINOS</span>
        <h1>Descubre cada puerto</h1>
        <p>
          Explora los lugares que forman parte de nuestra ruta
          y encuentra tu próxima aventura.
        </p>
      </div>

      <div className="filtros">
        <div className="campo-filtro campo-busqueda">
          <label htmlFor="buscar">Buscar destino</label>
          <input
            id="buscar"
            type="search"
            placeholder="Nombre, país o descripción..."
            value={buscar}
            onChange={(e) => cambiarFiltro(setBuscar, e.target.value)}
          />
        </div>

        <div className="campo-filtro">
          <label htmlFor="region">Región</label>
          <select
            id="region"
            value={region}
            onChange={(e) => cambiarFiltro(setRegion, e.target.value)}
          >
            <option value="">Todas las regiones</option>
            {regiones.map((nombre) => (
              <option key={nombre} value={nombre}>
                {nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="campo-filtro">
          <label htmlFor="pais">País</label>
          <select
            id="pais"
            value={pais}
            onChange={(e) => cambiarFiltro(setPais, e.target.value)}
          >
            <option value="">Todos los países</option>
            {paises.map((nombre) => (
              <option key={nombre} value={nombre}>
                {nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="campo-filtro">
          <label htmlFor="orden">Ordenar por</label>
          <select
            id="orden"
            value={orden}
            onChange={(e) => cambiarFiltro(setOrden, e.target.value)}
          >
            <option value="popularidad">Más populares</option>
            <option value="popularidad_asc">Menos populares</option>
            <option value="nombre">Nombre A-Z</option>
            <option value="nombre_desc">Nombre Z-A</option>
          </select>
        </div>
      </div>

      <div className="resultados-info">
        <span>
          {cargando
            ? 'Buscando destinos...'
            : `${paginacion.total} destinos encontrados`}
        </span>
      </div>

      {cargando && (
        <div className="estado-mensaje">
          <p>Cargando destinos, por favor espera...</p>
        </div>
      )}

      {!cargando && error && (
        <div className="estado-mensaje estado-error">
          <h3>No se pudieron cargar los destinos</h3>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>
            Volver a intentar
          </button>
        </div>
      )}

      {!cargando && !error && destinos.length === 0 && (
        <div className="estado-mensaje">
          <h3>No encontramos destinos</h3>
          <p>Prueba con otro nombre o cambia los filtros.</p>
        </div>
      )}

      {!cargando && !error && destinos.length > 0 && (
        <div className="destinos-grid">
          {destinos.map((destino) => (
            <article className="destino-card" key={destino.id}>
              {destino.imagen_url ? (
                <img
                  src={destino.imagen_url}
                  alt={destino.nombre}
                  className="destino-imagen"
                />
              ) : (
                <div className="destino-imagen imagen-placeholder">
                  ⚓
                </div>
              )}

              <div className="destino-contenido">
                <span className="destino-region">
                  {destino.region || 'Destino de crucero'}
                </span>

                <h2>{destino.nombre}</h2>
                <p className="destino-pais">{destino.pais}</p>

                <p className="destino-descripcion">
                  {destino.descripcion}
                </p>

                <div className="destino-datos">
                  <span>
                    ⏱ {destino.duracion_escala_hs} horas de escala
                  </span>
                  <span>★ {destino.popularidad}/100</span>
                </div>

                <a
                  href={`/destinos/${destino.id}`}
                  className="btn-detalle"
                >
                  Ver destino →
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {!cargando && !error && paginacion.totalPages > 1 && (
        <nav className="paginacion" aria-label="Paginación de destinos">
          <button
            disabled={!paginacion.hasPreviousPage}
            onClick={() => setPagina((actual) => actual - 1)}
          >
            ← Anterior
          </button>

          <span>
            Página {paginacion.page} de {paginacion.totalPages}
          </span>

          <button
            disabled={!paginacion.hasNextPage}
            onClick={() => setPagina((actual) => actual + 1)}
          >
            Siguiente →
          </button>
        </nav>
      )}
    </section>
  );
}
