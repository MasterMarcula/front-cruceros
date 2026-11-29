import { useEffect, useState } from "react";
import "../styles/admin.css";

const API_URL = import.meta.env.PUBLIC_API_URL;
const response = await fetch(`${API_URL}/api/destinos`);

const formularioInicial = {
  nombre: "",
  pais: "",
  region_id: "",
  descripcion: "",
  imagen_url: "",
  duracion_escala_hs: "",
  popularidad: 50,
};

export default function AdminDestinos() {
  const [destinos, setDestinos] = useState([]);
  const [formulario, setFormulario] = useState(formularioInicial);

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [editandoId, setEditandoId] = useState(null);
  const [eliminandoId, setEliminandoId] = useState(null);

  // Obtener los destinos de la API

  async function cargarDestinos() {
    try {
      setCargando(true);

      const lista = [];
      let pagina = 1;
      let haySiguiente = true;

      while (haySiguiente) {
        const respuesta = await fetch(
          `${API_URL}/destinos?page=${pagina}&limit=100`,
        );

        if (!respuesta.ok) {
          throw new Error("No se pudieron cargar los destinos.");
        }

        const resultado = await respuesta.json();

        lista.push(...(resultado.data || []));

        const paginacion =
          resultado["paginación"] || resultado.paginacion || {};

        haySiguiente = Boolean(paginacion.hasNextPage);
        pagina++;
      }

      setDestinos(lista);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarDestinos();
  }, []);

  // Actualizar los campos del formulario

  function manejarCambio(e) {
    const { name, value } = e.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  // Guardar un nuevo destino

  async function guardarDestino(e) {
    e.preventDefault();

    setMensaje("");
    setError("");

    if (
      !formulario.nombre.trim() ||
      !formulario.pais.trim() ||
      !formulario.region_id ||
      !formulario.descripcion.trim() ||
      !formulario.duracion_escala_hs
    ) {
      setError("Completa todos los campos obligatorios.");
      return;
    }

    const duracion = Number(formulario.duracion_escala_hs);
    const popularidad = Number(formulario.popularidad);

    if (!Number.isInteger(duracion) || duracion <= 0) {
      setError("La duración debe ser un número entero positivo.");
      return;
    }

    if (
      formulario.popularidad === "" ||
      !Number.isInteger(popularidad) ||
      popularidad < 0 ||
      popularidad > 100
    ) {
      setError("La popularidad debe estar entre 0 y 100.");
      return;
    }

    try {
      setGuardando(true);

      const datos = {
        nombre: formulario.nombre.trim(),
        pais: formulario.pais.trim(),
        region_id: Number(formulario.region_id),
        descripcion: formulario.descripcion.trim(),
        imagen_url: formulario.imagen_url.trim(),
        duracion_escala_hs: duracion,
        popularidad: popularidad,
      };

      const esEdicion = editandoId !== null;

      const url = esEdicion
        ? `${API_URL}/destinos/${editandoId}`
        : `${API_URL}/destinos`;

      const metodo = esEdicion ? "PUT" : "POST";

      const respuesta = await fetch(url, {
        method: metodo,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(datos),
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.message ||
            resultado.mensaje ||
            "No se pudo guardar el destino.",
        );
      }

      setMensaje(
        esEdicion
          ? "¡Destino actualizado correctamente!"
          : "¡Destino creado correctamente!",
      );

      setFormulario({ ...formularioInicial });
      setEditandoId(null);

      await cargarDestinos();
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  async function editarDestino(id) {
    setMensaje("");
    setError("");
    setGuardando(true);

    try {
      const respuesta = await fetch(`${API_URL}/destinos/${id}`);

      if (!respuesta.ok) {
        throw new Error("No se pudo obtener la información del destino.");
      }

      const resultado = await respuesta.json();
      const destino = resultado.data || resultado;

      setEditandoId(destino.id);

      setFormulario({
        nombre: destino.nombre || "",
        pais: destino.pais || "",
        region_id: String(destino.region_id ?? ""),
        descripcion: destino.descripcion || "",
        imagen_url: destino.imagen_url || "",
        duracion_escala_hs: destino.duracion_escala_hs ?? "",
        popularidad: destino.popularidad ?? 50,
      });

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  // Limpiar el formulario

  function limpiarFormulario() {
    setFormulario({ ...formularioInicial });
    setEditandoId(null);
    setMensaje("");
    setError("");
  }

  async function eliminarDestino(destino) {
    const confirmar = window.confirm(
      `¿Estás seguro de que deseas eliminar el destino "${destino.nombre}"?`,
    );

    if (!confirmar) {
      return;
    }

    setMensaje("");
    setError("");
    setEliminandoId(destino.id);

    try {
      const respuesta = await fetch(`${API_URL}/destinos/${destino.id}`, {
        method: "DELETE",
      });

      if (!respuesta.ok) {
        const resultado = await respuesta.json();

        throw new Error(
          resultado.message ||
            resultado.mensaje ||
            "No se pudo eliminar el destino.",
        );
      }

      if (editandoId === destino.id) {
        setFormulario({ ...formularioInicial });
        setEditandoId(null);
      }

      setMensaje(
        `El destino "${destino.nombre}" ha sido eliminado correctamente.`,
      );

      await cargarDestinos();
    } catch (err) {
      setError(err.message);
    } finally {
      setEliminandoId(null);
    }
  }

  return (
    <section className="admin container">
      <div className="admin-intro">
        <span>PANEL DE ADMINISTRACIÓN</span>
        <h1>Administración de destinos</h1>
        <p>Gestiona los puertos de nuestra ruta de crucero.</p>
      </div>

      {/* Estadísticas */}

      <div className="admin-estadisticas">
        <div className="admin-estadistica">
          <span>Destinos activos</span>
          <strong>{destinos.length}</strong>
        </div>

        <div className="admin-estadistica">
          <span>Países registrados</span>
          <strong>{new Set(destinos.map((d) => d.pais)).size}</strong>
        </div>

        <div className="admin-estadistica">
          <span>Regiones con destinos</span>
          <strong>
            {new Set(destinos.map((d) => d.region_id ?? d.region)).size}
          </strong>
        </div>
      </div>

      {/* Formulario */}

      <section className="admin-panel">
        <h2>
          {editandoId !== null ? "Editar destino" : "Añadir nuevo destino"}
        </h2>

        {editandoId !== null && (
          <div className="admin-aviso-edicion">
            Estás editando el destino #{editandoId}
          </div>
        )}

        <form onSubmit={guardarDestino}>
          <div className="admin-form-grid">
            <div className="admin-campo">
              <label htmlFor="nombre">Nombre *</label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                value={formulario.nombre}
                onChange={manejarCambio}
                placeholder="Ej. Lisboa"
                required
              />
            </div>

            <div className="admin-campo">
              <label htmlFor="pais">País *</label>
              <input
                id="pais"
                name="pais"
                type="text"
                value={formulario.pais}
                onChange={manejarCambio}
                placeholder="Ej. Portugal"
                required
              />
            </div>

            <div className="admin-campo">
              <label htmlFor="region_id">Región *</label>
              <select
                id="region_id"
                name="region_id"
                value={formulario.region_id}
                onChange={manejarCambio}
                required
              >
                <option value="">Selecciona una región</option>
                <option value="1">Mediterráneo</option>
                <option value="2">Caribe</option>
                <option value="3">Fiordos Noruegos</option>
              </select>
            </div>

            <div className="admin-campo">
              <label htmlFor="duracion_escala_hs">
                Duración de la escala (horas) *
              </label>
              <input
                id="duracion_escala_hs"
                name="duracion_escala_hs"
                type="number"
                min="1"
                step="1"
                value={formulario.duracion_escala_hs}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="admin-campo">
              <label htmlFor="popularidad">Popularidad (0-100) *</label>
              <input
                id="popularidad"
                name="popularidad"
                type="number"
                min="0"
                max="100"
                value={formulario.popularidad}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="admin-campo">
              <label htmlFor="imagen_url">URL de la imagen</label>
              <input
                id="imagen_url"
                name="imagen_url"
                type="url"
                value={formulario.imagen_url}
                onChange={manejarCambio}
                placeholder="https://..."
              />
            </div>

            <div className="admin-campo campo-completo">
              <label htmlFor="descripcion">Descripción *</label>
              <textarea
                id="descripcion"
                name="descripcion"
                rows="5"
                value={formulario.descripcion}
                onChange={manejarCambio}
                placeholder="Describe el destino..."
                required
              />
            </div>
          </div>

          <p className="admin-nota">* Campos obligatorios</p>

          {mensaje && (
            <div className="admin-exito" role="status">
              {mensaje}
            </div>
          )}

          {error && (
            <div className="admin-error" role="alert">
              {error}
            </div>
          )}

          <div className="admin-acciones">
            <button
              type="submit"
              className="admin-btn admin-btn-guardar"
              disabled={guardando || eliminandoId !== null}
            >
              {guardando
                ? "Procesando..."
                : editandoId !== null
                  ? "Guardar cambios"
                  : "+ Guardar destino"}
            </button>

            <button
              type="button"
              className="admin-btn admin-btn-limpiar"
              onClick={limpiarFormulario}
              disabled={guardando || eliminandoId !== null}
            >
              {editandoId !== null ? "Cancelar edición" : "Limpiar formulario"}
            </button>
          </div>
        </form>
      </section>

      {/* Listado de destinos */}

      <section className="admin-panel">
        <h2>Destinos registrados</h2>

        {cargando ? (
          <p>Cargando destinos...</p>
        ) : destinos.length === 0 ? (
          <p>No hay destinos registrados.</p>
        ) : (
          <div className="admin-tabla-contenedor">
            <table className="admin-tabla">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Destino</th>
                  <th>País</th>
                  <th>Región</th>
                  <th>Escala</th>
                  <th>Popularidad</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {destinos.map((destino) => (
                  <tr key={destino.id}>
                    <td>{destino.id}</td>
                    <td>{destino.nombre}</td>
                    <td>{destino.pais}</td>
                    <td>{destino.region}</td>

                    <td>{destino.duracion_escala_hs} h</td>

                    <td>{destino.popularidad}/100</td>

                    <td>
                      <div className="admin-tabla-acciones">
                        <a
                          href={`/destinos/${destino.id}`}
                          className="admin-btn-ver"
                        >
                          Ver
                        </a>

                        <button
                          type="button"
                          className="admin-btn-editar"
                          onClick={() => editarDestino(destino.id)}
                          disabled={guardando || eliminandoId !== null}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          className="admin-btn-eliminar"
                          onClick={() => eliminarDestino(destino)}
                          disabled={guardando || eliminandoId !== null}
                        >
                          {eliminandoId === destino.id
                            ? "Eliminando..."
                            : "Eliminar"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </section>
  );
}
