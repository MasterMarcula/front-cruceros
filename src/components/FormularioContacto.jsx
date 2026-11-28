
import { useState } from 'react';
import '../styles/contacto.css';

const FORMSPREE_URL =
  import.meta.env.PUBLIC_FORMSPREE_URL ||
  'https://formspree.io/f/meagnvgp';

const formularioInicial = {
  nombre: '',
  email: '',
  destino: '',
  pais: '',
  mensaje: '',
  consentimiento: false
};

export default function FormularioContacto() {

  const [formulario, setFormulario] =
    useState(formularioInicial);

  const [enviando, setEnviando] = useState(false);
  const [exito, setExito] = useState('');
  const [error, setError] = useState('');

  function manejarCambio(e) {

    const { name, value, type, checked } = e.target;

    setFormulario(anterior => ({
      ...anterior,
      [name]: type === 'checkbox'
        ? checked
        : value
    }));
  }

  async function enviarFormulario(e) {

    e.preventDefault();

    if (enviando) return;

    setExito('');
    setError('');

    if (
      !formulario.nombre.trim() ||
      !formulario.email.trim() ||
      !formulario.destino.trim() ||
      !formulario.pais.trim() ||
      !formulario.mensaje.trim()
    ) {
      setError('Completa todos los campos.');
      return;
    }

    if (formulario.mensaje.trim().length < 10) {
      setError(
        'El mensaje debe tener al menos 10 caracteres.'
      );
      return;
    }

    if (!formulario.consentimiento) {
      setError(
        'Debes aceptar el tratamiento de los datos.'
      );
      return;
    }

    try {

      setEnviando(true);

      const respuesta = await fetch(
        FORMSPREE_URL,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            nombre: formulario.nombre.trim(),
            email: formulario.email.trim(),
            destino: formulario.destino.trim(),
            pais: formulario.pais.trim(),
            mensaje: formulario.mensaje.trim(),
            consentimiento: 'Aceptado'
          })
        }
      );

      if (!respuesta.ok) {

        if (respuesta.status === 429) {
          throw new Error(
            'Demasiados envíos. Inténtalo más tarde.'
          );
        }

        throw new Error(
          'No se pudo enviar la sugerencia. Inténtalo nuevamente.'
        );
      }

      setExito(
        '¡Gracias! Tu sugerencia ha sido enviada correctamente.'
      );

      setFormulario({ ...formularioInicial });

    } catch (err) {

      setError(
        err instanceof TypeError
          ? 'No se pudo conectar con Formspree. Comprueba tu conexión a Internet.'
          : err.message
      );

    } finally {

      setEnviando(false);

    }
  }

  return (

    <section className="contacto-formulario">

      <h2>Envíanos tu sugerencia</h2>

      <form
        action={FORMSPREE_URL}
        method="POST"
        onSubmit={enviarFormulario}
      >

        <fieldset
          disabled={enviando}
          className="contacto-fieldset"
        >

          <div className="contacto-grid">

            <div className="contacto-campo">
              <label htmlFor="nombre">
                Nombre completo *
              </label>

              <input
                id="nombre"
                name="nombre"
                type="text"
                placeholder="Tu nombre"
                value={formulario.nombre}
                onChange={manejarCambio}
                maxLength={100}
                required
              />
            </div>

            <div className="contacto-campo">
              <label htmlFor="email">
                Correo electrónico *
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="correo@ejemplo.com"
                value={formulario.email}
                onChange={manejarCambio}
                maxLength={150}
                required
              />
            </div>

            <div className="contacto-campo">
              <label htmlFor="destino">
                Destino sugerido *
              </label>

              <input
                id="destino"
                name="destino"
                type="text"
                placeholder="Ej. Lisboa"
                value={formulario.destino}
                onChange={manejarCambio}
                maxLength={100}
                required
              />
            </div>

            <div className="contacto-campo">
              <label htmlFor="pais">
                País *
              </label>

              <input
                id="pais"
                name="pais"
                type="text"
                placeholder="Ej. Portugal"
                value={formulario.pais}
                onChange={manejarCambio}
                maxLength={100}
                required
              />
            </div>

            <div className="contacto-campo contacto-completo">
              <label htmlFor="mensaje">
                Mensaje *
              </label>

              <textarea
                id="mensaje"
                name="mensaje"
                rows="6"
                placeholder="¿Por qué recomiendas este destino?"
                value={formulario.mensaje}
                onChange={manejarCambio}
                minLength={10}
                maxLength={2000}
                required
              />

              <small>
                {formulario.mensaje.length}/2000 caracteres
              </small>
            </div>

          </div>

          <label className="contacto-consentimiento">

            <input
              type="checkbox"
              name="consentimiento"
              value="Aceptado"
              checked={formulario.consentimiento}
              onChange={manejarCambio}
              required
            />

            <span>
              Acepto el tratamiento de mis datos
              para gestionar esta sugerencia mediante
              el servicio externo Formspree.
            </span>

          </label>

          {exito && (
            <div className="contacto-exito" role="status">
              {exito}
            </div>
          )}

          {error && (
            <div className="contacto-error" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="contacto-boton"
            disabled={enviando}
          >
            {enviando
              ? 'Enviando...'
              : 'Enviar sugerencia'}
          </button>

        </fieldset>

      </form>

    </section>
  );
}
