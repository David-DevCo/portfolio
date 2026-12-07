// Actualiza title y metas de SEO/redes en cada ruta (SPA).
import { useEffect } from "react";
import { SITIO, OG_IMAGEN } from "../data/seo";

const asegurar = (selector, crear) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(crear.tag);
    Object.entries(crear.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  return el;
};

const meta = (clave, valor, contenido) =>
  asegurar(`meta[${clave}="${valor}"]`, { tag: "meta", attrs: { [clave]: valor } }).setAttribute(
    "content",
    contenido
  );

function useSeo({ titulo, descripcion, ruta = "/", imagen = OG_IMAGEN, noindex = false }) {
  useEffect(() => {
    const url = SITIO + (ruta === "/" ? "/" : ruta);
    const img = /^https?:/.test(imagen) ? imagen : SITIO + imagen;
    document.title = titulo;
    if (descripcion) meta("name", "description", descripcion);
    asegurar("link[rel=canonical]", { tag: "link", attrs: { rel: "canonical" } }).setAttribute(
      "href",
      url
    );
    meta("property", "og:title", titulo);
    if (descripcion) meta("property", "og:description", descripcion);
    meta("property", "og:url", url);
    meta("property", "og:image", img);
    meta("name", "twitter:title", titulo);
    if (descripcion) meta("name", "twitter:description", descripcion);
    const robots = document.head.querySelector('meta[name="robots"]');
    if (noindex) meta("name", "robots", "noindex");
    else if (robots) robots.remove();
  }, [titulo, descripcion, ruta, imagen, noindex]);
}

export default useSeo;
