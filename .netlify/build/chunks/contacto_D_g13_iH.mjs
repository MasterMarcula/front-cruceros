import { n as __exportAll } from "./compiler_rJtiA64C.mjs";
import { l as renderTemplate, r as renderComponent, u as maybeRenderHead } from "./server_D-dDn9jE.mjs";
import { n as createComponent, t as $$Layout } from "./Layout_B3Vd3xyb.mjs";
import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/FormularioContacto.jsx
var FORMSPREE_URL = "https://formspree.io/f/meagnvgp";
var formularioInicial = {
	nombre: "",
	email: "",
	destino: "",
	pais: "",
	mensaje: "",
	consentimiento: false
};
function FormularioContacto() {
	const [formulario, setFormulario] = useState(formularioInicial);
	const [enviando, setEnviando] = useState(false);
	const [exito, setExito] = useState("");
	const [error, setError] = useState("");
	function manejarCambio(e) {
		const { name, value, type, checked } = e.target;
		setFormulario((anterior) => ({
			...anterior,
			[name]: type === "checkbox" ? checked : value
		}));
	}
	async function enviarFormulario(e) {
		e.preventDefault();
		if (enviando) return;
		setExito("");
		setError("");
		if (!formulario.nombre.trim() || !formulario.email.trim() || !formulario.destino.trim() || !formulario.pais.trim() || !formulario.mensaje.trim()) {
			setError("Completa todos los campos.");
			return;
		}
		if (formulario.mensaje.trim().length < 10) {
			setError("El mensaje debe tener al menos 10 caracteres.");
			return;
		}
		if (!formulario.consentimiento) {
			setError("Debes aceptar el tratamiento de los datos.");
			return;
		}
		try {
			setEnviando(true);
			const respuesta = await fetch(FORMSPREE_URL, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"Accept": "application/json"
				},
				body: JSON.stringify({
					nombre: formulario.nombre.trim(),
					email: formulario.email.trim(),
					destino: formulario.destino.trim(),
					pais: formulario.pais.trim(),
					mensaje: formulario.mensaje.trim(),
					consentimiento: "Aceptado"
				})
			});
			if (!respuesta.ok) {
				if (respuesta.status === 429) throw new Error("Demasiados envíos. Inténtalo más tarde.");
				throw new Error("No se pudo enviar la sugerencia. Inténtalo nuevamente.");
			}
			setExito("¡Gracias! Tu sugerencia ha sido enviada correctamente.");
			setFormulario({ ...formularioInicial });
		} catch (err) {
			setError(err instanceof TypeError ? "No se pudo conectar con Formspree. Comprueba tu conexión a Internet." : err.message);
		} finally {
			setEnviando(false);
		}
	}
	return /* @__PURE__ */ jsxs("section", {
		className: "contacto-formulario",
		children: [/* @__PURE__ */ jsx("h2", { children: "Envíanos tu sugerencia" }), /* @__PURE__ */ jsx("form", {
			action: FORMSPREE_URL,
			method: "POST",
			onSubmit: enviarFormulario,
			children: /* @__PURE__ */ jsxs("fieldset", {
				disabled: enviando,
				className: "contacto-fieldset",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "contacto-grid",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "contacto-campo",
								children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "nombre",
									children: "Nombre completo *"
								}), /* @__PURE__ */ jsx("input", {
									id: "nombre",
									name: "nombre",
									type: "text",
									placeholder: "Tu nombre",
									value: formulario.nombre,
									onChange: manejarCambio,
									maxLength: 100,
									required: true
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "contacto-campo",
								children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "email",
									children: "Correo electrónico *"
								}), /* @__PURE__ */ jsx("input", {
									id: "email",
									name: "email",
									type: "email",
									placeholder: "correo@ejemplo.com",
									value: formulario.email,
									onChange: manejarCambio,
									maxLength: 150,
									required: true
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "contacto-campo",
								children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "destino",
									children: "Destino sugerido *"
								}), /* @__PURE__ */ jsx("input", {
									id: "destino",
									name: "destino",
									type: "text",
									placeholder: "Ej. Lisboa",
									value: formulario.destino,
									onChange: manejarCambio,
									maxLength: 100,
									required: true
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "contacto-campo",
								children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "pais",
									children: "País *"
								}), /* @__PURE__ */ jsx("input", {
									id: "pais",
									name: "pais",
									type: "text",
									placeholder: "Ej. Portugal",
									value: formulario.pais,
									onChange: manejarCambio,
									maxLength: 100,
									required: true
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "contacto-campo contacto-completo",
								children: [
									/* @__PURE__ */ jsx("label", {
										htmlFor: "mensaje",
										children: "Mensaje *"
									}),
									/* @__PURE__ */ jsx("textarea", {
										id: "mensaje",
										name: "mensaje",
										rows: "6",
										placeholder: "¿Por qué recomiendas este destino?",
										value: formulario.mensaje,
										onChange: manejarCambio,
										minLength: 10,
										maxLength: 2e3,
										required: true
									}),
									/* @__PURE__ */ jsxs("small", { children: [formulario.mensaje.length, "/2000 caracteres"] })
								]
							})
						]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "contacto-consentimiento",
						children: [/* @__PURE__ */ jsx("input", {
							type: "checkbox",
							name: "consentimiento",
							value: "Aceptado",
							checked: formulario.consentimiento,
							onChange: manejarCambio,
							required: true
						}), /* @__PURE__ */ jsx("span", { children: "Acepto el tratamiento de mis datos para gestionar esta sugerencia mediante el servicio externo Formspree." })]
					}),
					exito && /* @__PURE__ */ jsx("div", {
						className: "contacto-exito",
						role: "status",
						children: exito
					}),
					error && /* @__PURE__ */ jsx("div", {
						className: "contacto-error",
						role: "alert",
						children: error
					}),
					/* @__PURE__ */ jsx("button", {
						type: "submit",
						className: "contacto-boton",
						disabled: enviando,
						children: enviando ? "Enviando..." : "Enviar sugerencia"
					})
				]
			})
		})]
	});
}
// src/pages/contacto.astro
var contacto_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Contacto,
	file: () => $$file,
	url: () => $$url
});
var $$Contacto = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Contacto | Bitácora de Cruceros",
		"description": "Envíanos tus sugerencias de nuevos destinos."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="contacto-hero"><div class="container"><span>CONTACTA CON NOSOTROS</span><h1>¿Qué destino nos recomiendas?</h1><p>Ayúdanos a descubrir nuevos puertos y mejorar nuestra Bitácora de Cruceros.</p></div></section><div class="container contacto-contenedor"><aside class="contacto-info"><span class="contacto-icono">⚓</span><h2>Tu opinión es importante</h2><p>¿Conoces algún puerto que deberíamos incluir en nuestro itinerario?</p><p>Comparte tus recomendaciones y ayúdanos a descubrir nuevas experiencias.</p><hr><h3>¿Qué puedes sugerir?</h3><ul><li>Nuevos destinos.</li><li>Atracciones turísticas.</li><li>Excursiones interesantes.</li><li>Consejos para viajeros.</li><li>Mejoras para nuestra web.</li></ul></aside>${renderComponent($$result, "FormularioContacto", FormularioContacto, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "C:/Users/Marcos/Desktop/Entrega1/PROYECTO-CRUCEROS/front-cruceros/src/components/FormularioContacto.jsx",
		"client:component-export": "default"
	})}</div>` })}`;
}, "C:/Users/Marcos/Desktop/Entrega1/PROYECTO-CRUCEROS/front-cruceros/src/pages/contacto.astro", void 0);
var $$file = "C:/Users/Marcos/Desktop/Entrega1/PROYECTO-CRUCEROS/front-cruceros/src/pages/contacto.astro";
var $$url = "/contacto";
// \0virtual:astro:page:src/pages/contacto@_@astro
var page = () => contacto_exports;
export { page };
