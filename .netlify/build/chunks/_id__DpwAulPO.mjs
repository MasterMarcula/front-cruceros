import { n as __exportAll, t as createAstro } from "./compiler_rJtiA64C.mjs";
import { l as renderTemplate, r as renderComponent } from "./server_D-dDn9jE.mjs";
import { n as createComponent, t as $$Layout } from "./Layout_B3Vd3xyb.mjs";
import { useEffect, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/DetalleDestino.jsx
var API_URL = "https://onrender.com";
function DetalleDestino({ id }) {
	const [destino, setDestino] = useState(null);
	const [cargando, setCargando] = useState(true);
	const [error, setError] = useState("");
	useEffect(() => {
		const controlador = new AbortController();
		async function cargarDestino() {
			try {
				setCargando(true);
				setError("");
				const respuesta = await fetch(`${API_URL}/destinos/${id}`, { signal: controlador.signal });
				if (respuesta.status === 404) throw new Error("El destino no existe.");
				if (!respuesta.ok) throw new Error("No se pudo cargar el destino.");
				const resultado = await respuesta.json();
				setDestino(resultado.data || resultado);
			} catch (err) {
				if (err.name !== "AbortError") setError(err.message);
			} finally {
				if (!controlador.signal.aborted) setCargando(false);
			}
		}
		cargarDestino();
		return () => controlador.abort();
	}, [id]);
	if (cargando) return /* @__PURE__ */ jsxs("div", {
		className: "detalle-estado",
		children: [/* @__PURE__ */ jsx("h2", { children: "Cargando destino..." }), /* @__PURE__ */ jsx("p", { children: "Estamos consultando la información." })]
	});
	if (error || !destino) return /* @__PURE__ */ jsxs("div", {
		className: "detalle-estado",
		children: [
			/* @__PURE__ */ jsx("h2", { children: "No se pudo mostrar el destino" }),
			/* @__PURE__ */ jsx("p", { children: error || "Destino no encontrado." }),
			/* @__PURE__ */ jsx("a", {
				href: "/destinos",
				className: "detalle-boton",
				children: "Volver a los destinos"
			})
		]
	});
	const atracciones = destino.atracciones || [];
	const resenas = destino.resenas || destino["reseñas"] || [];
	const escalas = destino.escalas || [];
	const valoracionMedia = resenas.length > 0 ? (resenas.reduce((total, resena) => total + Number(resena.calificacion), 0) / resenas.length).toFixed(1) : null;
	return /* @__PURE__ */ jsxs("main", {
		className: "detalle-destino container",
		children: [
			/* @__PURE__ */ jsx("a", {
				href: "/destinos",
				className: "volver-destinos",
				children: "← Volver a los destinos"
			}),
			destino.imagen_url && /* @__PURE__ */ jsx("img", {
				src: destino.imagen_url,
				alt: destino.nombre,
				className: "detalle-imagen"
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "detalle-intro",
				children: [
					/* @__PURE__ */ jsxs("span", {
						className: "detalle-region",
						children: [
							destino.pais,
							" · ",
							destino.region
						]
					}),
					/* @__PURE__ */ jsx("h1", { children: destino.nombre }),
					/* @__PURE__ */ jsx("p", { children: destino.descripcion })
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "detalle-datos",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "dato-card",
						children: [/* @__PURE__ */ jsx("span", { children: "⏱ Duración de la escala" }), /* @__PURE__ */ jsxs("strong", { children: [destino.duracion_escala_hs, " horas"] })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "dato-card",
						children: [/* @__PURE__ */ jsx("span", { children: "★ Popularidad" }), /* @__PURE__ */ jsxs("strong", { children: [destino.popularidad, "/100"] })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "dato-card",
						children: [/* @__PURE__ */ jsx("span", { children: "📍 País" }), /* @__PURE__ */ jsx("strong", { children: destino.pais })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "dato-card",
						children: [/* @__PURE__ */ jsx("span", { children: "💬 Valoración de viajeros" }), /* @__PURE__ */ jsx("strong", { children: valoracionMedia ? `${valoracionMedia}/5` : "Sin reseñas" })]
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "detalle-seccion",
				children: [/* @__PURE__ */ jsx("h2", { children: "📍 Atracciones turísticas" }), atracciones.length === 0 ? /* @__PURE__ */ jsx("p", { children: "No hay atracciones registradas." }) : /* @__PURE__ */ jsx("div", {
					className: "atracciones-grid",
					children: atracciones.map((atraccion) => /* @__PURE__ */ jsxs("article", {
						className: "atraccion-card",
						children: [
							/* @__PURE__ */ jsx("h3", { children: atraccion.nombre }),
							/* @__PURE__ */ jsxs("p", { children: ["Tipo: ", atraccion.tipo] }),
							/* @__PURE__ */ jsxs("p", { children: [
								"Coste estimado:",
								" ",
								/* @__PURE__ */ jsx("strong", { children: atraccion.costo_estimado == null ? "No disponible" : Number(atraccion.costo_estimado) === 0 ? "Gratis" : atraccion.costo_estimado })
							] })
						]
					}, atraccion.id))
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "detalle-seccion",
				children: [/* @__PURE__ */ jsx("h2", { children: "⚓ Información de las escalas" }), escalas.length === 0 ? /* @__PURE__ */ jsx("p", { children: "No hay escalas programadas." }) : /* @__PURE__ */ jsx("div", {
					className: "tabla-contenedor",
					children: /* @__PURE__ */ jsxs("table", {
						className: "tabla-escalas",
						children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
							/* @__PURE__ */ jsx("th", { children: "Barco" }),
							/* @__PURE__ */ jsx("th", { children: "Día" }),
							/* @__PURE__ */ jsx("th", { children: "Llegada" }),
							/* @__PURE__ */ jsx("th", { children: "Salida" })
						] }) }), /* @__PURE__ */ jsx("tbody", { children: escalas.map((escala) => /* @__PURE__ */ jsxs("tr", { children: [
							/* @__PURE__ */ jsx("td", { children: escala.barco || escala.nombre_barco || escala.nombre || escala.barco_id }),
							/* @__PURE__ */ jsx("td", { children: escala.orden_dia }),
							/* @__PURE__ */ jsx("td", { children: escala.hora_llegada }),
							/* @__PURE__ */ jsx("td", { children: escala.hora_salida })
						] }, escala.id)) })]
					})
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "detalle-seccion",
				children: [/* @__PURE__ */ jsx("h2", { children: "💬 Reseñas de viajeros" }), resenas.length === 0 ? /* @__PURE__ */ jsx("p", { children: "Todavía no hay reseñas para este destino." }) : /* @__PURE__ */ jsx("div", {
					className: "resenas-grid",
					children: resenas.map((resena) => /* @__PURE__ */ jsxs("article", {
						className: "resena-card",
						children: [
							/* @__PURE__ */ jsx("h3", { children: resena.usuario }),
							/* @__PURE__ */ jsxs("div", {
								className: "estrellas",
								children: ["★".repeat(Math.max(0, Math.min(5, Number(resena.calificacion) || 0))), "☆".repeat(5 - Math.max(0, Math.min(5, Number(resena.calificacion) || 0)))]
							}),
							/* @__PURE__ */ jsx("p", { children: resena.comentario }),
							resena.fecha_creacion && /* @__PURE__ */ jsx("small", { children: new Date(resena.fecha_creacion).toLocaleDateString("es-ES") })
						]
					}, resena.id))
				})]
			})
		]
	});
}
// src/pages/destinos/[id].astro
var _id__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Id,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Id = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Id;
	const { id } = Astro.params;
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Detalle del destino | Bitácora de Cruceros",
		"description": "Descubre toda la información de nuestro destino."
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DetalleDestino", DetalleDestino, {
		"id": id,
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "C:/Users/Marcos/Desktop/Entrega1/PROYECTO-CRUCEROS/front-cruceros/src/components/DetalleDestino.jsx",
		"client:component-export": "default"
	})}` })}`;
}, "C:/Users/Marcos/Desktop/Entrega1/PROYECTO-CRUCEROS/front-cruceros/src/pages/destinos/[id].astro", void 0);
var $$file = "C:/Users/Marcos/Desktop/Entrega1/PROYECTO-CRUCEROS/front-cruceros/src/pages/destinos/[id].astro";
var $$url = "/destinos/[id]";
// \0virtual:astro:page:src/pages/destinos/[id]@_@astro
var page = () => _id__exports;
export { page };
