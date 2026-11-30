import { n as __exportAll } from "./compiler_rJtiA64C.mjs";
import { l as renderTemplate, r as renderComponent, u as maybeRenderHead } from "./server_D-dDn9jE.mjs";
import { n as createComponent, t as $$Layout } from "./Layout_B3Vd3xyb.mjs";
// src/pages/acerca.astro
var acerca_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Acerca,
	file: () => $$file,
	url: () => $$url
});
var $$Acerca = createComponent(($$result, $$props, $$slots) => {
	const consejos = [
		{
			icono: "📋",
			titulo: "Documentación",
			descripcion: "Comprueba la validez de tu pasaporte, los visados necesarios y la documentación exigida por cada destino."
		},
		{
			icono: "🧳",
			titulo: "Equipaje",
			descripcion: "Prepara ropa cómoda, calzado adecuado, protección solar y prendas apropiadas para el clima de cada puerto."
		},
		{
			icono: "⏱️",
			titulo: "Durante las escalas",
			descripcion: "Consulta los horarios del barco y regresa con suficiente antelación antes de la hora límite de embarque."
		},
		{
			icono: "🏥",
			titulo: "Salud y seguridad",
			descripcion: "Contrata un seguro de viaje adecuado y lleva contigo los medicamentos que necesites."
		},
		{
			icono: "💳",
			titulo: "Dinero y moneda",
			descripcion: "Consulta la moneda local de cada destino y las posibles comisiones de tus tarjetas bancarias."
		},
		{
			icono: "🌱",
			titulo: "Turismo responsable",
			descripcion: "Respeta las costumbres locales, protege el medioambiente y apoya a los pequeños comercios."
		}
	];
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Acerca de | Bitácora de Cruceros",
		"description": "Conoce nuestra historia, descubre la ruta y consulta nuestra guía del viajero."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="acerca-hero"><div class="container"><span class="acerca-etiqueta">BITÁCORA DE CRUCEROS</span><h1>Mucho más que un viaje</h1><p>Cada puerto es una oportunidad para descubrir nuevas culturas, paisajes y experiencias.</p><a href="#ruta" class="acerca-boton">Descubre nuestra ruta</a></div></section><section class="acerca-seccion container"><div class="acerca-historia"><div><span class="acerca-subtitulo">NUESTRA HISTORIA</span><h2>Pasión por viajar y descubrir</h2><p>Bitácora de Cruceros nace como un proyecto que combina la pasión por los viajes, la navegación y la tecnología.</p><p>Nuestro objetivo es ofrecer a los viajeros una plataforma donde puedan conocer los destinos de un crucero, descubrir sus principales atracciones y planificar mejor cada escala.</p><p>Queremos que cada viajero disfrute de experiencias inolvidables, desde el Mediterráneo hasta el Caribe.</p></div><div class="acerca-frase"><span>⚓</span><blockquote>Cada puerto tiene una historia. Cada viaje, un recuerdo.</blockquote><small>Bitácora de Cruceros</small></div></div><!-- Estadísticas del itinerario --><div class="acerca-estadisticas"><div><span>⚓</span><strong>4</strong><p>Puertos</p></div><div><span>🌍</span><strong>3</strong><p>Países y territorios</p></div><div><span>🗺️</span><strong>2</strong><p>Regiones</p></div><div><span>⏱️</span><strong>34</strong><p>Horas de escala</p></div></div></section><section id="ruta" class="acerca-ruta"><div class="container"><div class="acerca-encabezado"><span class="acerca-subtitulo">NUESTRO ITINERARIO</span><h2>Descubre la ruta del crucero</h2><p>Explora el mapa y pulsa sobre los marcadores para conocer cada uno de nuestros puertos.</p></div>${renderComponent($$result, "MapaCrucero", null, {
		"client:only": "react",
		"client:component-hydration": "only",
		"client:component-path": "C:/Users/Marcos/Desktop/Entrega1/PROYECTO-CRUCEROS/front-cruceros/src/components/MapaCrucero.jsx",
		"client:component-export": "default"
	}, { "fallback": ($$result) => renderTemplate`<p>Cargando mapa interactivo...</p>` })}</div></section><section class="acerca-seccion container"><div class="acerca-encabezado"><span class="acerca-subtitulo">PREPARA TU AVENTURA</span><h2>Guía del viajero</h2><p>Consejos prácticos para disfrutar al máximo de tu experiencia a bordo y en cada destino.</p></div><div class="guia-grid">${consejos.map((consejo) => renderTemplate`<article class="guia-card"><span class="guia-icono">${consejo.icono}</span><h3>${consejo.titulo}</h3><p>${consejo.descripcion}</p></article>`)}</div></section><section class="acerca-cta"><div class="container"><h2>Tu próxima aventura comienza aquí</h2><p>Descubre todos nuestros destinos y empieza a planificar tu próxima escala.</p><a href="/destinos" class="acerca-boton">Explorar destinos →</a></div></section>` })}`;
}, "C:/Users/Marcos/Desktop/Entrega1/PROYECTO-CRUCEROS/front-cruceros/src/pages/acerca.astro", void 0);
var $$file = "C:/Users/Marcos/Desktop/Entrega1/PROYECTO-CRUCEROS/front-cruceros/src/pages/acerca.astro";
var $$url = "/acerca";
// \0virtual:astro:page:src/pages/acerca@_@astro
var page = () => acerca_exports;
export { page };
