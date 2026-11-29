
import { useEffect, useState } from 'react';
import '../styles/detalle.css';

const apiUrl = import.meta.env.PUBLIC_API_URL;
const response = await fetch(`${apiUrl}/api/destinos`);

export default function DetalleDestino({ id }) {

  const [destino, setDestino] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  // Obtener los datos del destino
  useEffect(() => {
    const controlador = new AbortController();

    async function cargarDestino() {
      try {
        setCargando(true);
        setError('');

        const respuesta = await fetch(
          `${API_URL}/destinos/${id}`,
          { signal: controlador.signal }
        );

        if (respuesta.status === 404) {
          throw new Error('El destino no existe.');
        }

        if (!respuesta.ok) {
          throw new Error('No se pudo cargar el destino.');
        }

        const resultado = await respuesta.json();

        setDestino(resultado.data || resultado);

      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    }

    cargarDestino();

    return () => controlador.abort();

  }, [id]);

  // Estado de carga
  if (cargando) {
    return (
      <div className="detalle-estado">
        <h2>Cargando destino...</h2>
        <p>Estamos consultando la información.</p>
      </div>
    );
  }

  // Estado de error
  if (error || !destino) {
    return (
      <div className="detalle-estado">
        <h2>No se pudo mostrar el destino</h2>
        <p>{error || 'Destino no encontrado.'}</p>
        <a href="/destinos" className="detalle-boton">
          Volver a los destinos
        </a>
      </div>
    );
  }

  const atracciones = destino.atracciones || [];
  const resenas = destino.resenas || destino['reseñas'] || [];
  const escalas = destino.escalas || [];

  // Calcular la valoración media
  const valoracionMedia = resenas.length > 0
    ? (
        resenas.reduce(
          (total, resena) =>
            total + Number(resena.calificacion),
          0
        ) / resenas.length
      ).toFixed(1)
    : null;

  return (
    <main className="detalle-destino container">

      <a href="/destinos" className="volver-destinos">
        ← Volver a los destinos
      </a>

      {/* Imagen principal */}

      {destino.imagen_url && (
        <img
          src={destino.imagen_url}
          alt={destino.nombre}
          className="detalle-imagen"
        />
      )}

      {/* Información principal */}

      <section className="detalle-intro">

        <span className="detalle-region">
          {destino.pais} · {destino.region}
        </span>

        <h1>{destino.nombre}</h1>

        <p>{destino.descripcion}</p>

      </section>

      {/* Información técnica */}

      <section className="detalle-datos">

        <div className="dato-card">
          <span>⏱ Duración de la escala</span>
          <strong>
            {destino.duracion_escala_hs} horas
          </strong>
        </div>

        <div className="dato-card">
          <span>★ Popularidad</span>
          <strong>{destino.popularidad}/100</strong>
        </div>

        <div className="dato-card">
          <span>📍 País</span>
          <strong>{destino.pais}</strong>
        </div>

        <div className="dato-card">
          <span>💬 Valoración de viajeros</span>
          <strong>
            {valoracionMedia
              ? `${valoracionMedia}/5`
              : 'Sin reseñas'}
          </strong>
        </div>

      </section>

      {/* Atracciones turísticas */}

      <section className="detalle-seccion">

        <h2>📍 Atracciones turísticas</h2>

        {atracciones.length === 0 ? (
          <p>No hay atracciones registradas.</p>
        ) : (
          <div className="atracciones-grid">

            {atracciones.map((atraccion) => (
              <article
                className="atraccion-card"
                key={atraccion.id}
              >

                <h3>{atraccion.nombre}</h3>

                <p>Tipo: {atraccion.tipo}</p>

                <p>
                  Coste estimado:{' '}
                  <strong>
                    {atraccion.costo_estimado == null
                      ? 'No disponible'
                      : Number(atraccion.costo_estimado) === 0
                        ? 'Gratis'
                        : atraccion.costo_estimado}
                  </strong>
                </p>

              </article>
            ))}

          </div>
        )}

      </section>

      {/* Escalas del crucero */}

      <section className="detalle-seccion">

        <h2>⚓ Información de las escalas</h2>

        {escalas.length === 0 ? (
          <p>No hay escalas programadas.</p>
        ) : (
          <div className="tabla-contenedor">

            <table className="tabla-escalas">

              <thead>
                <tr>
                  <th>Barco</th>
                  <th>Día</th>
                  <th>Llegada</th>
                  <th>Salida</th>
                </tr>
              </thead>

              <tbody>

                {escalas.map((escala) => (
                  <tr key={escala.id}>
                    <td>
                      {escala.barco ||
                        escala.nombre_barco ||
                        escala.nombre ||
                        escala.barco_id}
                    </td>
                    <td>{escala.orden_dia}</td>
                    <td>{escala.hora_llegada}</td>
                    <td>{escala.hora_salida}</td>
                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        )}

      </section>

      {/* Reseñas de viajeros */}

      <section className="detalle-seccion">

        <h2>💬 Reseñas de viajeros</h2>

        {resenas.length === 0 ? (
          <p>Todavía no hay reseñas para este destino.</p>
        ) : (
          <div className="resenas-grid">

            {resenas.map((resena) => (
              <article
                className="resena-card"
                key={resena.id}
              >

                <h3>{resena.usuario}</h3>

                <div className="estrellas">
                  {'★'.repeat(
                    Math.max(0, Math.min(
                      5, Number(resena.calificacion) || 0
                    ))
                  )}
                  {'☆'.repeat(
                    5 - Math.max(0, Math.min(
                      5, Number(resena.calificacion) || 0
                    ))
                  )}
                </div>

                <p>{resena.comentario}</p>

                {resena.fecha_creacion && (
                  <small>
                    {new Date(
                      resena.fecha_creacion
                    ).toLocaleDateString('es-ES')}
                  </small>
                )}

              </article>
            ))}

          </div>
        )}

      </section>

    </main>
  );
}
