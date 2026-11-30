import { n as __exportAll } from "./compiler_rJtiA64C.mjs";
import { l as renderTemplate, r as renderComponent } from "./server_D-dDn9jE.mjs";
import { n as createComponent, t as $$Layout } from "./Layout_B3Vd3xyb.mjs";
import { useEffect, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/AdminDestinos.jsx
var API_URL = "https://onrender.com";
var formularioInicial = {
	nombre: "",
	pais: "",
	region_id: "",
	descripcion: "",
	imagen_url: "",
	duracion_escala_hs: "",
	popularidad: 50
};
function AdminDestinos() {
	const [destinos, setDestinos] = useState([]);
	const [formulario, setFormulario] = useState(formularioInicial);
	const [cargando, setCargando] = useState(true);
	const [guardando, setGuardando] = useState(false);
	const [mensaje, setMensaje] = useState("");
	const [error, setError] = useState("");
	const [editandoId, setEditandoId] = useState(null);
	const [eliminandoId, setEliminandoId] = useState(null);
	async function cargarDestinos() {
		try {
			setCargando(true);
			const lista = [];
			let pagina = 1;
			let haySiguiente = true;
			while (haySiguiente) {
				const respuesta = await fetch(`${API_URL}/destinos?page=${pagina}&limit=100`);
				if (!respuesta.ok) throw new Error("No se pudieron cargar los destinos.");
				const resultado = await respuesta.json();
				lista.push(...resultado.data || []);
				const paginacion = resultado["paginación"] || resultado.paginacion || {};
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
	function manejarCambio(e) {
		const { name, value } = e.target;
		setFormulario((anterior) => ({
			...anterior,
			[name]: value
		}));
	}
	async function guardarDestino(e) {
		e.preventDefault();
		setMensaje("");
		setError("");
		if (!formulario.nombre.trim() || !formulario.pais.trim() || !formulario.region_id || !formulario.descripcion.trim() || !formulario.duracion_escala_hs) {
			setError("Completa todos los campos obligatorios.");
			return;
		}
		const duracion = Number(formulario.duracion_escala_hs);
		const popularidad = Number(formulario.popularidad);
		if (!Number.isInteger(duracion) || duracion <= 0) {
			setError("La duración debe ser un número entero positivo.");
			return;
		}
		if (formulario.popularidad === "" || !Number.isInteger(popularidad) || popularidad < 0 || popularidad > 100) {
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
				popularidad
			};
			const esEdicion = editandoId !== null;
			const url = esEdicion ? `${API_URL}/destinos/${editandoId}` : `${API_URL}/destinos`;
			const respuesta = await fetch(url, {
				method: esEdicion ? "PUT" : "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(datos)
			});
			const resultado = await respuesta.json();
			if (!respuesta.ok) throw new Error(resultado.message || resultado.mensaje || "No se pudo guardar el destino.");
			setMensaje(esEdicion ? "¡Destino actualizado correctamente!" : "¡Destino creado correctamente!");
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
			if (!respuesta.ok) throw new Error("No se pudo obtener la información del destino.");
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
				popularidad: destino.popularidad ?? 50
			});
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		} catch (err) {
			setError(err.message);
		} finally {
			setGuardando(false);
		}
	}
	function limpiarFormulario() {
		setFormulario({ ...formularioInicial });
		setEditandoId(null);
		setMensaje("");
		setError("");
	}
	async function eliminarDestino(destino) {
		if (!window.confirm(`¿Estás seguro de que deseas eliminar el destino "${destino.nombre}"?`)) return;
		setMensaje("");
		setError("");
		setEliminandoId(destino.id);
		try {
			const respuesta = await fetch(`${API_URL}/destinos/${destino.id}`, { method: "DELETE" });
			if (!respuesta.ok) {
				const resultado = await respuesta.json();
				throw new Error(resultado.message || resultado.mensaje || "No se pudo eliminar el destino.");
			}
			if (editandoId === destino.id) {
				setFormulario({ ...formularioInicial });
				setEditandoId(null);
			}
			setMensaje(`El destino "${destino.nombre}" ha sido eliminado correctamente.`);
			await cargarDestinos();
		} catch (err) {
			setError(err.message);
		} finally {
			setEliminandoId(null);
		}
	}
	return /* @__PURE__ */ jsxs("section", {
		className: "admin container",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "admin-intro",
				children: [
					/* @__PURE__ */ jsx("span", { children: "PANEL DE ADMINISTRACIÓN" }),
					/* @__PURE__ */ jsx("h1", { children: "Administración de destinos" }),
					/* @__PURE__ */ jsx("p", { children: "Gestiona los puertos de nuestra ruta de crucero." })
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "admin-estadisticas",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "admin-estadistica",
						children: [/* @__PURE__ */ jsx("span", { children: "Destinos activos" }), /* @__PURE__ */ jsx("strong", { children: destinos.length })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "admin-estadistica",
						children: [/* @__PURE__ */ jsx("span", { children: "Países registrados" }), /* @__PURE__ */ jsx("strong", { children: new Set(destinos.map((d) => d.pais)).size })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "admin-estadistica",
						children: [/* @__PURE__ */ jsx("span", { children: "Regiones con destinos" }), /* @__PURE__ */ jsx("strong", { children: new Set(destinos.map((d) => d.region_id ?? d.region)).size })]
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "admin-panel",
				children: [
					/* @__PURE__ */ jsx("h2", { children: editandoId !== null ? "Editar destino" : "Añadir nuevo destino" }),
					editandoId !== null && /* @__PURE__ */ jsxs("div", {
						className: "admin-aviso-edicion",
						children: ["Estás editando el destino #", editandoId]
					}),
					/* @__PURE__ */ jsxs("form", {
						onSubmit: guardarDestino,
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "admin-form-grid",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "admin-campo",
										children: [/* @__PURE__ */ jsx("label", {
											htmlFor: "nombre",
											children: "Nombre *"
										}), /* @__PURE__ */ jsx("input", {
											id: "nombre",
											name: "nombre",
											type: "text",
											value: formulario.nombre,
											onChange: manejarCambio,
											placeholder: "Ej. Lisboa",
											required: true
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "admin-campo",
										children: [/* @__PURE__ */ jsx("label", {
											htmlFor: "pais",
											children: "País *"
										}), /* @__PURE__ */ jsx("input", {
											id: "pais",
											name: "pais",
											type: "text",
											value: formulario.pais,
											onChange: manejarCambio,
											placeholder: "Ej. Portugal",
											required: true
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "admin-campo",
										children: [/* @__PURE__ */ jsx("label", {
											htmlFor: "region_id",
											children: "Región *"
										}), /* @__PURE__ */ jsxs("select", {
											id: "region_id",
											name: "region_id",
											value: formulario.region_id,
											onChange: manejarCambio,
											required: true,
											children: [
												/* @__PURE__ */ jsx("option", {
													value: "",
													children: "Selecciona una región"
												}),
												/* @__PURE__ */ jsx("option", {
													value: "1",
													children: "Mediterráneo"
												}),
												/* @__PURE__ */ jsx("option", {
													value: "2",
													children: "Caribe"
												}),
												/* @__PURE__ */ jsx("option", {
													value: "3",
													children: "Fiordos Noruegos"
												})
											]
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "admin-campo",
										children: [/* @__PURE__ */ jsx("label", {
											htmlFor: "duracion_escala_hs",
											children: "Duración de la escala (horas) *"
										}), /* @__PURE__ */ jsx("input", {
											id: "duracion_escala_hs",
											name: "duracion_escala_hs",
											type: "number",
											min: "1",
											step: "1",
											value: formulario.duracion_escala_hs,
											onChange: manejarCambio,
											required: true
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "admin-campo",
										children: [/* @__PURE__ */ jsx("label", {
											htmlFor: "popularidad",
											children: "Popularidad (0-100) *"
										}), /* @__PURE__ */ jsx("input", {
											id: "popularidad",
											name: "popularidad",
											type: "number",
											min: "0",
											max: "100",
											value: formulario.popularidad,
											onChange: manejarCambio,
											required: true
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "admin-campo",
										children: [/* @__PURE__ */ jsx("label", {
											htmlFor: "imagen_url",
											children: "URL de la imagen"
										}), /* @__PURE__ */ jsx("input", {
											id: "imagen_url",
											name: "imagen_url",
											type: "url",
											value: formulario.imagen_url,
											onChange: manejarCambio,
											placeholder: "https://..."
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "admin-campo campo-completo",
										children: [/* @__PURE__ */ jsx("label", {
											htmlFor: "descripcion",
											children: "Descripción *"
										}), /* @__PURE__ */ jsx("textarea", {
											id: "descripcion",
											name: "descripcion",
											rows: "5",
											value: formulario.descripcion,
											onChange: manejarCambio,
											placeholder: "Describe el destino...",
											required: true
										})]
									})
								]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "admin-nota",
								children: "* Campos obligatorios"
							}),
							mensaje && /* @__PURE__ */ jsx("div", {
								className: "admin-exito",
								role: "status",
								children: mensaje
							}),
							error && /* @__PURE__ */ jsx("div", {
								className: "admin-error",
								role: "alert",
								children: error
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "admin-acciones",
								children: [/* @__PURE__ */ jsx("button", {
									type: "submit",
									className: "admin-btn admin-btn-guardar",
									disabled: guardando || eliminandoId !== null,
									children: guardando ? "Procesando..." : editandoId !== null ? "Guardar cambios" : "+ Guardar destino"
								}), /* @__PURE__ */ jsx("button", {
									type: "button",
									className: "admin-btn admin-btn-limpiar",
									onClick: limpiarFormulario,
									disabled: guardando || eliminandoId !== null,
									children: editandoId !== null ? "Cancelar edición" : "Limpiar formulario"
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "admin-panel",
				children: [/* @__PURE__ */ jsx("h2", { children: "Destinos registrados" }), cargando ? /* @__PURE__ */ jsx("p", { children: "Cargando destinos..." }) : destinos.length === 0 ? /* @__PURE__ */ jsx("p", { children: "No hay destinos registrados." }) : /* @__PURE__ */ jsx("div", {
					className: "admin-tabla-contenedor",
					children: /* @__PURE__ */ jsxs("table", {
						className: "admin-tabla",
						children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
							/* @__PURE__ */ jsx("th", { children: "ID" }),
							/* @__PURE__ */ jsx("th", { children: "Destino" }),
							/* @__PURE__ */ jsx("th", { children: "País" }),
							/* @__PURE__ */ jsx("th", { children: "Región" }),
							/* @__PURE__ */ jsx("th", { children: "Escala" }),
							/* @__PURE__ */ jsx("th", { children: "Popularidad" }),
							/* @__PURE__ */ jsx("th", { children: "Acciones" })
						] }) }), /* @__PURE__ */ jsx("tbody", { children: destinos.map((destino) => /* @__PURE__ */ jsxs("tr", { children: [
							/* @__PURE__ */ jsx("td", { children: destino.id }),
							/* @__PURE__ */ jsx("td", { children: destino.nombre }),
							/* @__PURE__ */ jsx("td", { children: destino.pais }),
							/* @__PURE__ */ jsx("td", { children: destino.region }),
							/* @__PURE__ */ jsxs("td", { children: [destino.duracion_escala_hs, " h"] }),
							/* @__PURE__ */ jsxs("td", { children: [destino.popularidad, "/100"] }),
							/* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsxs("div", {
								className: "admin-tabla-acciones",
								children: [
									/* @__PURE__ */ jsx("a", {
										href: `/destinos/${destino.id}`,
										className: "admin-btn-ver",
										children: "Ver"
									}),
									/* @__PURE__ */ jsx("button", {
										type: "button",
										className: "admin-btn-editar",
										onClick: () => editarDestino(destino.id),
										disabled: guardando || eliminandoId !== null,
										children: "Editar"
									}),
									/* @__PURE__ */ jsx("button", {
										type: "button",
										className: "admin-btn-eliminar",
										onClick: () => eliminarDestino(destino),
										disabled: guardando || eliminandoId !== null,
										children: eliminandoId === destino.id ? "Eliminando..." : "Eliminar"
									})
								]
							}) })
						] }, destino.id)) })]
					})
				})]
			})
		]
	});
}
// src/pages/admin.astro
var admin_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Admin,
	file: () => $$file,
	url: () => $$url
});
var $$Admin = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Administración | Bitácora de Cruceros",
		"description": "Panel de administración de destinos."
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "AdminDestinos", AdminDestinos, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "C:/Users/Marcos/Desktop/Entrega1/PROYECTO-CRUCEROS/front-cruceros/src/components/AdminDestinos.jsx",
		"client:component-export": "default"
	})}` })}`;
}, "C:/Users/Marcos/Desktop/Entrega1/PROYECTO-CRUCEROS/front-cruceros/src/pages/admin.astro", void 0);
var $$file = "C:/Users/Marcos/Desktop/Entrega1/PROYECTO-CRUCEROS/front-cruceros/src/pages/admin.astro";
var $$url = "/admin";
// \0virtual:astro:page:src/pages/admin@_@astro
var page = () => admin_exports;
export { page };
