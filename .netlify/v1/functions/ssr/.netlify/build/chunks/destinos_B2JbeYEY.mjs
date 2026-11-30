import { n as __exportAll } from "./compiler_rJtiA64C.mjs";
import { l as renderTemplate, r as renderComponent } from "./server_D-dDn9jE.mjs";
import { n as createComponent, t as $$Layout } from "./Layout_B3Vd3xyb.mjs";
import { useEffect, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/ListaDestinos.jsx
var API_URL = "https://onrender.com";
function ListaDestinos() {
	const [destinos, setDestinos] = useState([]);
	const [regiones, setRegiones] = useState([]);
	const [paises, setPaises] = useState([]);
	const [buscar, setBuscar] = useState("");
	const [region, setRegion] = useState("");
	const [pais, setPais] = useState("");
	const [orden, setOrden] = useState("popularidad");
	const [pagina, setPagina] = useState(1);
	const [paginacion, setPaginacion] = useState({
		page: 1,
		totalPages: 1,
		total: 0,
		hasNextPage: false,
		hasPreviousPage: false
	});
	const [cargando, setCargando] = useState(true);
	const [error, setError] = useState("");
	useEffect(() => {
		async function cargarOpciones() {
			try {
				const respuesta = await fetch(`${API_URL}/destinos?page=1&limit=100`);
				if (!respuesta.ok) throw new Error("No se pudieron cargar las opciones de filtros.");
				const lista = (await respuesta.json()).data || [];
				const regionesUnicas = [...new Set(lista.map((d) => d.region).filter(Boolean))];
				const paisesUnicos = [...new Set(lista.map((d) => d.pais).filter(Boolean))];
				setRegiones(regionesUnicas);
				setPaises(paisesUnicos);
			} catch (err) {
				console.error("Error al cargar filtros:", err);
			}
		}
		cargarOpciones();
	}, []);
	useEffect(() => {
		const controlador = new AbortController();
		async function cargarDestinos() {
			try {
				setCargando(true);
				setError("");
				const parametros = new URLSearchParams({
					buscar,
					region,
					pais,
					orden,
					page: String(pagina),
					limit: "6"
				});
				const respuesta = await fetch(`${API_URL}/destinos?${parametros.toString()}`, { signal: controlador.signal });
				if (!respuesta.ok) throw new Error("No se pudieron obtener los destinos.");
				const resultado = await respuesta.json();
				setDestinos(resultado.data || []);
				const datosPaginacion = resultado["paginación"] || resultado.paginacion || {};
				setPaginacion({
					page: datosPaginacion.page || pagina,
					totalPages: datosPaginacion.totalPages || 1,
					total: datosPaginacion.total || 0,
					hasNextPage: Boolean(datosPaginacion.hasNextPage),
					hasPreviousPage: Boolean(datosPaginacion.hasPreviousPage)
				});
			} catch (err) {
				if (err.name !== "AbortError") {
					setError(err.message || "Ha ocurrido un error inesperado.");
					setDestinos([]);
				}
			} finally {
				if (!controlador.signal.aborted) setCargando(false);
			}
		}
		cargarDestinos();
		return () => controlador.abort();
	}, [
		buscar,
		region,
		pais,
		orden,
		pagina
	]);
	function cambiarFiltro(setter, valor) {
		setter(valor);
		setPagina(1);
	}
	return /* @__PURE__ */ jsxs("section", {
		className: "catalogo container",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "catalogo-intro",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "etiqueta",
						children: "NUESTROS DESTINOS"
					}),
					/* @__PURE__ */ jsx("h1", { children: "Descubre cada puerto" }),
					/* @__PURE__ */ jsx("p", { children: "Explora los lugares que forman parte de nuestra ruta y encuentra tu próxima aventura." })
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "filtros",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "campo-filtro campo-busqueda",
						children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "buscar",
							children: "Buscar destino"
						}), /* @__PURE__ */ jsx("input", {
							id: "buscar",
							type: "search",
							placeholder: "Nombre, país o descripción...",
							value: buscar,
							onChange: (e) => cambiarFiltro(setBuscar, e.target.value)
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "campo-filtro",
						children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "region",
							children: "Región"
						}), /* @__PURE__ */ jsxs("select", {
							id: "region",
							value: region,
							onChange: (e) => cambiarFiltro(setRegion, e.target.value),
							children: [/* @__PURE__ */ jsx("option", {
								value: "",
								children: "Todas las regiones"
							}), regiones.map((nombre) => /* @__PURE__ */ jsx("option", {
								value: nombre,
								children: nombre
							}, nombre))]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "campo-filtro",
						children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "pais",
							children: "País"
						}), /* @__PURE__ */ jsxs("select", {
							id: "pais",
							value: pais,
							onChange: (e) => cambiarFiltro(setPais, e.target.value),
							children: [/* @__PURE__ */ jsx("option", {
								value: "",
								children: "Todos los países"
							}), paises.map((nombre) => /* @__PURE__ */ jsx("option", {
								value: nombre,
								children: nombre
							}, nombre))]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "campo-filtro",
						children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "orden",
							children: "Ordenar por"
						}), /* @__PURE__ */ jsxs("select", {
							id: "orden",
							value: orden,
							onChange: (e) => cambiarFiltro(setOrden, e.target.value),
							children: [
								/* @__PURE__ */ jsx("option", {
									value: "popularidad",
									children: "Más populares"
								}),
								/* @__PURE__ */ jsx("option", {
									value: "popularidad_asc",
									children: "Menos populares"
								}),
								/* @__PURE__ */ jsx("option", {
									value: "nombre",
									children: "Nombre A-Z"
								}),
								/* @__PURE__ */ jsx("option", {
									value: "nombre_desc",
									children: "Nombre Z-A"
								})
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "resultados-info",
				children: /* @__PURE__ */ jsx("span", { children: cargando ? "Buscando destinos..." : `${paginacion.total} destinos encontrados` })
			}),
			cargando && /* @__PURE__ */ jsx("div", {
				className: "estado-mensaje",
				children: /* @__PURE__ */ jsx("p", { children: "Cargando destinos, por favor espera..." })
			}),
			!cargando && error && /* @__PURE__ */ jsxs("div", {
				className: "estado-mensaje estado-error",
				children: [
					/* @__PURE__ */ jsx("h3", { children: "No se pudieron cargar los destinos" }),
					/* @__PURE__ */ jsx("p", { children: error }),
					/* @__PURE__ */ jsx("button", {
						onClick: () => window.location.reload(),
						children: "Volver a intentar"
					})
				]
			}),
			!cargando && !error && destinos.length === 0 && /* @__PURE__ */ jsxs("div", {
				className: "estado-mensaje",
				children: [/* @__PURE__ */ jsx("h3", { children: "No encontramos destinos" }), /* @__PURE__ */ jsx("p", { children: "Prueba con otro nombre o cambia los filtros." })]
			}),
			!cargando && !error && destinos.length > 0 && /* @__PURE__ */ jsx("div", {
				className: "destinos-grid",
				children: destinos.map((destino) => /* @__PURE__ */ jsxs("article", {
					className: "destino-card",
					children: [destino.imagen_url ? /* @__PURE__ */ jsx("img", {
						src: destino.imagen_url,
						alt: destino.nombre,
						className: "destino-imagen"
					}) : /* @__PURE__ */ jsx("div", {
						className: "destino-imagen imagen-placeholder",
						children: "⚓"
					}), /* @__PURE__ */ jsxs("div", {
						className: "destino-contenido",
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "destino-region",
								children: destino.region || "Destino de crucero"
							}),
							/* @__PURE__ */ jsx("h2", { children: destino.nombre }),
							/* @__PURE__ */ jsx("p", {
								className: "destino-pais",
								children: destino.pais
							}),
							/* @__PURE__ */ jsx("p", {
								className: "destino-descripcion",
								children: destino.descripcion
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "destino-datos",
								children: [/* @__PURE__ */ jsxs("span", { children: [
									"⏱ ",
									destino.duracion_escala_hs,
									" horas de escala"
								] }), /* @__PURE__ */ jsxs("span", { children: [
									"★ ",
									destino.popularidad,
									"/100"
								] })]
							}),
							/* @__PURE__ */ jsx("a", {
								href: `/destinos/${destino.id}`,
								className: "btn-detalle",
								children: "Ver destino →"
							})
						]
					})]
				}, destino.id))
			}),
			!cargando && !error && paginacion.totalPages > 1 && /* @__PURE__ */ jsxs("nav", {
				className: "paginacion",
				"aria-label": "Paginación de destinos",
				children: [
					/* @__PURE__ */ jsx("button", {
						disabled: !paginacion.hasPreviousPage,
						onClick: () => setPagina((actual) => actual - 1),
						children: "← Anterior"
					}),
					/* @__PURE__ */ jsxs("span", { children: [
						"Página ",
						paginacion.page,
						" de ",
						paginacion.totalPages
					] }),
					/* @__PURE__ */ jsx("button", {
						disabled: !paginacion.hasNextPage,
						onClick: () => setPagina((actual) => actual + 1),
						children: "Siguiente →"
					})
				]
			})
		]
	});
}
// src/pages/destinos.astro
var destinos_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Destinos,
	file: () => $$file,
	url: () => $$url
});
var $$Destinos = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Destinos | Bitácora de Cruceros",
		"description": "Explora los destinos de nuestra ruta de crucero."
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ListaDestinos", ListaDestinos, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "C:/Users/Marcos/Desktop/Entrega1/PROYECTO-CRUCEROS/front-cruceros/src/components/ListaDestinos.jsx",
		"client:component-export": "default"
	})}` })}`;
}, "C:/Users/Marcos/Desktop/Entrega1/PROYECTO-CRUCEROS/front-cruceros/src/pages/destinos.astro", void 0);
var $$file = "C:/Users/Marcos/Desktop/Entrega1/PROYECTO-CRUCEROS/front-cruceros/src/pages/destinos.astro";
var $$url = "/destinos";
// \0virtual:astro:page:src/pages/destinos@_@astro
var page = () => destinos_exports;
export { page };
