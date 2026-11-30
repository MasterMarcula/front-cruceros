import { t as createAstro } from "./compiler_rJtiA64C.mjs";
import { h as InvalidComponentArgs, q as AstroError } from "./errors-data_DPhLYUDi.mjs";
import { d as renderHead, l as renderTemplate, m as addAttribute, o as renderSlot } from "./server_D-dDn9jE.mjs";
// node_modules/.pnpm/@astrojs+runtime@0.1.2/node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function validateArgs(args) {
	if (args.length !== 3) return false;
	if (!args[0] || typeof args[0] !== "object") return false;
	return true;
}
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = (...args) => {
		if (!validateArgs(args)) throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(...args);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// src/layouts/Layout.astro
createAstro("https://astro.build");
var $$Layout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Layout;
	const { title = "Bitácora de Cruceros", description = "Descubre los destinos de nuestro viaje." } = Astro.props;
	return renderTemplate`<html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><meta name="description"${addAttribute(description, "content")}><title>${title}</title>${renderHead($$result)}</head><body><header class="header"><nav class="navbar container"><a href="/" class="logo"><span class="logo-icon">⚓</span>Bitácora de Cruceros</a><div class="nav-links"><a href="/">Inicio</a><a href="/destinos">Destinos</a><a href="/acerca">Acerca de</a><a href="/contacto">Contacto</a><a href="/admin">Administración</a></div></nav></header><main>${renderSlot($$result, $$slots["default"])}</main><footer class="footer"><div class="container footer-content"><div><h3>Bitácora de Cruceros</h3><p>Descubriendo el mundo puerto a puerto.</p></div><p>© 2026 Bitácora de Cruceros</p></div></footer></body></html>`;
}, "C:/Users/Marcos/Desktop/Entrega1/PROYECTO-CRUCEROS/front-cruceros/src/layouts/Layout.astro", void 0);
export { createComponent as n, $$Layout as t };
