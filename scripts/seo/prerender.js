// Postbuild: genera HTML estático por ruta (title, description, canonical, OG, JSON-LD)
// y sitemap.xml a partir de build/index.html. Se ejecuta solo tras `npm run build`.
const fs = require("fs");
const path = require("path");
const http = require("http");
const { execFile } = require("child_process");
const { promisify } = require("util");
const execFileAsync = promisify(execFile);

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

// --- Render del body con Chrome headless (PRERENDER_DOM=0 lo omite) ---------
const MIME = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif",
  ".ico": "image/x-icon", ".woff": "font/woff", ".woff2": "font/woff2", ".ttf": "font/ttf",
  ".mp4": "video/mp4", ".pdf": "application/pdf", ".txt": "text/plain", ".xml": "application/xml",
};

function servidorEstatico() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      const limpio = decodeURIComponent(req.url.split("?")[0]);
      let f = path.join(BUILD, limpio);
      if (!f.startsWith(BUILD)) f = path.join(BUILD, "index.html");
      if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
      if (!fs.existsSync(f) || !fs.statSync(f).isFile()) f = path.join(BUILD, "index.html");
      res.writeHead(200, { "Content-Type": MIME[path.extname(f)] || "application/octet-stream" });
      fs.createReadStream(f).pipe(res);
    });
    srv.listen(0, "127.0.0.1", () => resolve(srv));
  });
}

// Devuelve el contenido interno de <div id="root"> del DOM volcado
function extraerRoot(dom) {
  const ini = dom.indexOf('<div id="root">');
  if (ini < 0) return null;
  const desde = ini + '<div id="root">'.length;
  const re = /<div\b|<\/div>/g;
  re.lastIndex = desde;
  let profundidad = 1;
  let m;
  while ((m = re.exec(dom))) {
    profundidad += m[0] === "</div>" ? -1 : 1;
    if (profundidad === 0) return dom.slice(desde, m.index);
  }
  return null;
}

async function renderizarBodies(rutas) {
  const resultado = {};
  if (process.env.PRERENDER_DOM === "0") {
    console.log("prerender: PRERENDER_DOM=0, se omite el render del body");
    return resultado;
  }
  const chrome = process.env.CHROME_PATH || "/usr/bin/google-chrome";
  if (!fs.existsSync(chrome)) {
    console.warn(`prerender: AVISO Chrome no encontrado (${chrome}); se deja solo el head`);
    return resultado;
  }
  const srv = await servidorEstatico();
  const puerto = srv.address().port;
  const perfil = fs.mkdtempSync(path.join(require("os").tmpdir(), "prerender-chrome-"));
  try {
    for (const ruta of rutas) {
      try {
        // Async: el servidor estático vive en este mismo proceso
        const { stdout: dom } = await execFileAsync(
          chrome,
          [
            "--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
            `--user-data-dir=${perfil}`, "--virtual-time-budget=5000", "--dump-dom",
            `http://127.0.0.1:${puerto}${ruta}`,
          ],
          { encoding: "utf8", timeout: 60000, maxBuffer: 64 * 1024 * 1024 }
        );
        const root = extraerRoot(dom);
        if (root && root.length > 200) resultado[ruta] = root;
        else console.warn(`prerender: AVISO ${ruta}: DOM vacío, se deja solo el head`);
      } catch (e) {
        console.warn(`prerender: AVISO ${ruta}: fallo Chrome (${e.message.split("\n")[0]}); se deja solo el head`);
      }
    }
  } finally {
    srv.close();
    fs.rmSync(perfil, { recursive: true, force: true });
  }
  return resultado;
}

const conBody = (html, root) =>
  html.replace(/<div id="root"><\/div>/, () => `<div id="root">${root}</div>`);

(async () => {
  const indice = path.join(BUILD, "index.html");
  if (!fs.existsSync(indice)) throw new Error("prerender: build/index.html no existe; corre npm run build");
  const plantilla = fs.readFileSync(indice, "utf8");
  const { talleres, talleresActivos: activos, requisitosMinimos } = await cargar("talleres.js");
  const { SITIO, seoCursos, seoServicios, seoCurso, seoBrochure, jsonLdCurso, jsonLdNegocio, jsonLdFaq, seoBlog, seoServicio, seoArticulo, jsonLdServicio, jsonLdArticulo, jsonLdMigas, redirecciones, redirigirRetiradoPorDefecto } =
    await cargar("seo.js");
  const { faqCursos, faqCurso, faqServicios } = await cargar("faq.js");
  const { serviciosLista } = await cargar("serviciosLista.js");
  const { articulos } = await cargar("blog.js");

  // ruta -> { html (solo head), body: boolean }
  const paginas = new Map();
  const generadas = [];
  const agregar = (ruta, html, body = true) => {
    paginas.set(ruta, { html, body });
    generadas.push(ruta);
  };

  const negocio = ldScript(jsonLdNegocio(serviciosLista));
  agregar("/", plantilla.replace(/<\/head>/, () => negocio + "</head>"));
  agregar("/cursos", pagina(plantilla, SITIO, seoCursos, ldScript(jsonLdFaq(faqCursos))));
  agregar("/servicios", pagina(plantilla, SITIO, seoServicios, negocio + ldScript(jsonLdFaq(faqServicios))));

  for (const sv of serviciosLista) {
    const seo = seoServicio(sv);
    agregar(
      seo.ruta,
      pagina(
        plantilla,
        SITIO,
        seo,
        ldScript(jsonLdServicio(sv)) +
          ldScript(jsonLdMigas([["Inicio", "/"], ["Servicios", "/servicios"], [sv.titulo, seo.ruta]])) +
          ldScript(jsonLdFaq(sv.faq))
      )
    );
  }

  agregar(
    seoBlog.ruta,
    pagina(plantilla, SITIO, seoBlog, ldScript(jsonLdMigas([["Inicio", "/"], ["Blog", "/blog"]])))
  );
  for (const a of articulos) {
    const seo = seoArticulo(a);
    agregar(
      seo.ruta,
      pagina(
        plantilla,
        SITIO,
        seo,
        ldScript(jsonLdArticulo(a)) +
          ldScript(jsonLdMigas([["Inicio", "/"], ["Blog", "/blog"], [a.titulo, seo.ruta]]))
      )
    );
  }

  for (const t of activos) {
    const seo = seoCurso(t);
    const extra =
      ldScript(jsonLdCurso(t, requisitosMinimos)) + ldScript(jsonLdMigas([["Inicio", "/"], ["Cursos", "/cursos"], [t.titulo, seo.ruta]])) + ldScript(jsonLdFaq(faqCurso(t)));
    agregar(seo.ruta, pagina(plantilla, SITIO, seo, extra));
    const sb = seoBrochure(t);
    agregar(sb.ruta, pagina(plantilla, SITIO, sb), false);
  }

  // Body renderizado con Chrome (el head se conserva el nuestro)
  const bodies = await renderizarBodies([...paginas].filter(([, p]) => p.body).map(([r]) => r));
  let conDom = 0;
  for (const [ruta, p] of paginas) {
    const html = bodies[ruta] ? conBody(p.html, bodies[ruta]) : p.html;
    if (bodies[ruta]) conDom++;
    if (ruta === "/") fs.writeFileSync(indice, html);
    else escribir(ruta, html);
  }

  // Redirecciones de URLs retiradas (mismas que los <Redirect> de src/router/Routes.js)
  const destinos = { ...redirecciones };
  for (const t of talleres) {
    const r = "/cursos/" + t.id;
    if (!t.activo && !destinos[r]) destinos[r] = redirigirRetiradoPorDefecto;
  }
  for (const [origen, destino] of Object.entries(destinos)) {
    const url = SITIO + destino;
    escribir(
      origen,
      `<!doctype html><html lang="es"><head><meta charset="utf-8"/>` +
        `<title>Página movida | CodeJar</title>` +
        `<meta name="robots" content="noindex"/>` +
        `<link rel="canonical" href="${esc(url)}"/>` +
        `<meta http-equiv="refresh" content="0; url=${esc(destino)}"/></head>` +
        `<body><p>Esta página se movió. <a href="${esc(destino)}">Ir a ${esc(url)}</a></p></body></html>`
    );
  }

  const hoy = new Date().toISOString().slice(0, 10);
  const fechaArticulo = Object.fromEntries(articulos.map((a) => [`/blog/${a.slug}`, a.fecha]));
  const prioridad = (r) =>
    r === "/blog" ? "0.6" : r.startsWith("/blog/") ? "0.7" : r.startsWith("/servicios/") ? "0.8" : (r === "/" ? "1.0" : r === "/cursos" || r === "/cursos/fullstack-js" || r === "/cursos/flutter-firebase-mvp" ? "0.9" : "0.8");
  const orden = [
    "/", "/cursos", "/servicios",
    ...generadas.filter((r) => r.startsWith("/servicios/")),
    ...generadas.filter((r) => r.startsWith("/cursos/") && !r.endsWith("/brochure")),
    "/blog",
    ...generadas.filter((r) => r.startsWith("/blog/")),
  ];
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    orden
      .map(
        (r) =>
          `  <url>\n    <loc>${esc(SITIO + (r === "/" ? "/" : r))}</loc>\n    <lastmod>${fechaArticulo[r] || hoy}</lastmod>\n    <priority>${prioridad(r)}</priority>\n  </url>`
      )
      .join("\n") +
    `\n</urlset>\n`;
  fs.writeFileSync(path.join(BUILD, "sitemap.xml"), xml);

  console.log(`prerender: ${generadas.length} páginas HTML (${conDom} con body renderizado), ${Object.keys(destinos).length} redirecciones + sitemap.xml (${orden.length} URLs)`);
  generadas.forEach((r) => console.log("  " + r));
  Object.entries(destinos).forEach(([o, d]) => console.log(`  ${o} -> ${d}`));
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
