// Postbuild: genera HTML estático por ruta (title, description, canonical, OG, JSON-LD)
// y sitemap.xml a partir de build/index.html. Se ejecuta solo tras `npm run build`.
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..", "..");
const BUILD = path.join(ROOT, "build");

const cargar = (archivo) =>
  import(
    "data:text/javascript," +
      encodeURIComponent(fs.readFileSync(path.join(ROOT, "src", "data", archivo), "utf8"))
  );

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// Reemplaza una etiqueta completa (una por línea o minificada) por una nueva
function reemplazar(html, regex, nueva, nombre) {
  if (!regex.test(html)) throw new Error(`prerender: no se encontró ${nombre} en index.html`);
  return html.replace(regex, () => nueva);
}

function pagina(plantilla, SITIO, seo, extraHead = "") {
  if (seo.noindex) extraHead += '<meta name="robots" content="noindex"/>';
  const url = SITIO + seo.ruta;
  let h = plantilla;
  h = reemplazar(h, /<title>[^<]*<\/title>/, `<title>${esc(seo.titulo)}</title>`, "title");
  h = reemplazar(h, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(seo.descripcion)}"/>`, "description");
  h = reemplazar(h, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${esc(url)}"/>`, "canonical");
  h = reemplazar(h, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(seo.titulo)}"/>`, "og:title");
  h = reemplazar(h, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(seo.descripcion)}"/>`, "og:description");
  h = reemplazar(h, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${esc(url)}"/>`, "og:url");
  h = reemplazar(h, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(seo.titulo)}"/>`, "twitter:title");
  h = reemplazar(h, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(seo.descripcion)}"/>`, "twitter:description");
  if (extraHead) h = reemplazar(h, /<\/head>/, extraHead + "</head>", "</head>");
  return h;
}

const ldScript = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

function escribir(ruta, html) {
  const dir = path.join(BUILD, ruta);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
}

(async () => {
  const indice = path.join(BUILD, "index.html");
  if (!fs.existsSync(indice)) throw new Error("prerender: build/index.html no existe; corre npm run build");
  const plantilla = fs.readFileSync(indice, "utf8");
  const { talleresActivos: talleres, requisitosMinimos } = await cargar("talleres.js");
  const { SITIO, seoCursos, seoServicios, seoCurso, seoBrochure, jsonLdCurso } = await cargar("seo.js");

  const generadas = [];
  escribir("cursos", pagina(plantilla, SITIO, seoCursos));
  generadas.push("/cursos");
  escribir("servicios", pagina(plantilla, SITIO, seoServicios));
  generadas.push("/servicios");

  for (const t of talleres) {
    const seo = seoCurso(t);
    const migas = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: SITIO + "/" },
        { "@type": "ListItem", position: 2, name: "Cursos", item: SITIO + "/cursos" },
        { "@type": "ListItem", position: 3, name: t.titulo, item: SITIO + seo.ruta },
      ],
    };
    const extra = ldScript(jsonLdCurso(t, requisitosMinimos)) + ldScript(migas);
    escribir(path.join("cursos", t.id), pagina(plantilla, SITIO, seo, extra));
    generadas.push(seo.ruta);
    const sb = seoBrochure(t);
    escribir(path.join("cursos", t.id, "brochure"), pagina(plantilla, SITIO, sb));
    generadas.push(sb.ruta);
  }

  const hoy = new Date().toISOString().slice(0, 10);
  const prioridad = (r) => (r === "/" ? "1.0" : r === "/cursos" || r === "/cursos/fullstack-js" || r === "/cursos/flutter-firebase-mvp" ? "0.9" : "0.8");
  const orden = ["/", "/cursos", "/servicios", ...generadas.filter((r) => r.startsWith("/cursos/") && !r.endsWith("/brochure"))];
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    orden
      .map(
        (r) =>
          `  <url>\n    <loc>${esc(SITIO + (r === "/" ? "/" : r))}</loc>\n    <lastmod>${hoy}</lastmod>\n    <priority>${prioridad(r)}</priority>\n  </url>`
      )
      .join("\n") +
    `\n</urlset>\n`;
  fs.writeFileSync(path.join(BUILD, "sitemap.xml"), xml);

  console.log(`prerender: ${generadas.length} páginas HTML + sitemap.xml (${orden.length} URLs)`);
  generadas.forEach((r) => console.log("  " + r));
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
