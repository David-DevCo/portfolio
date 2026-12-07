// Genera un brochure PDF (A4, 2 páginas) por taller con Chrome headless.
// Uso: npm run brochures   (CHROME_PATH para cambiar el binario de Chrome)
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const fi = require("react-icons/fi");
const si = require("react-icons/si");

const ROOT = path.resolve(__dirname, "..", "..");
const OUT = path.join(ROOT, "public", "brochures");
const CHROME = process.env.CHROME_PATH || "/usr/bin/google-chrome";

// Mismo mapa id -> ícono que src/components/talleres/iconos.js (ese archivo usa JSX)
const iconos = {
  poo: fi.FiBox,
  "bases-de-datos": fi.FiDatabase,
  "web-js": si.SiReact,
  laravel: si.SiLaravel,
  "analisis-datos": si.SiPython,
  ciberseguridad: fi.FiShield,
  flutter: si.SiFlutter,
  cloud: fi.FiCloud,
  "flutter-agentes-ia": si.SiFlutter,
};

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const icono = (id) =>
  renderToStaticMarkup(
    React.createElement(iconos[id] || fi.FiBox, { size: 30, color: "#10b981" })
  );

async function cargarDatos() {
  const src = fs.readFileSync(path.join(ROOT, "src", "data", "talleres.js"), "utf8");
  return import("data:text/javascript," + encodeURIComponent(src));
}

function cargarEmpresas() {
  const src = fs.readFileSync(
    path.join(ROOT, "src", "components", "portfolio", "ExperienciasCarrusel.jsx"),
    "utf8"
  );
  const out = [];
  const re = /company:\s*'([^']+)'/g;
  let m;
  while ((m = re.exec(src))) out.push(m[1]);
  return out;
}

const CSS = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: #090d16; }
body {
  font-family: 'Nunito', sans-serif; color: #94a3b8; font-size: 10.5pt; line-height: 1.55;
  -webkit-print-color-adjust: exact; print-color-adjust: exact;
}
.page {
  width: 210mm; height: 297mm; overflow: hidden; page-break-after: always;
  box-sizing: border-box; padding: 18mm 18mm 16mm; background: #090d16;
  display: flex; flex-direction: column;
}
.page:last-child { page-break-after: auto; }
.mono { font-family: 'JetBrains Mono', monospace; }
.top {
  display: flex; justify-content: space-between; align-items: baseline;
  padding-bottom: 4mm; border-bottom: 1px solid rgba(255,255,255,0.08);
}
.brand { font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 12pt; color: #f8fafc; }
.brand span { color: #10b981; }
.label {
  font-family: 'JetBrains Mono', monospace; font-size: 8pt; letter-spacing: 0.04em;
  color: #94a3b8; text-transform: uppercase;
}
.hero { margin-top: 14mm; }
.hero-row { display: flex; gap: 5mm; align-items: flex-start; }
.ico {
  flex: none; width: 15mm; height: 15mm; border: 1px solid rgba(255,255,255,0.08);
  border-radius: 6px; display: flex; align-items: center; justify-content: center; margin-top: 1mm;
}
h1 { font-size: 25pt; line-height: 1.15; color: #f8fafc; font-weight: 800; }
.tag { margin-top: 5mm; font-size: 12pt; color: #10b981; font-weight: 600; }
h2 {
  font-family: 'JetBrains Mono', monospace; font-size: 8.5pt; font-weight: 500;
  color: #10b981; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 2.5mm;
}
.block { margin-top: 11mm; }
.lead { font-size: 12pt; color: #cbd5e1; line-height: 1.6; }
.block p { color: #cbd5e1; }
.ficha { margin-top: 11mm; border-top: 1px solid rgba(255,255,255,0.08); }
.row {
  display: grid; grid-template-columns: 34mm 1fr; gap: 5mm; padding: 3.2mm 0;
  border-bottom: 1px solid rgba(255,255,255,0.08);
}
.row dt { font-family: 'JetBrains Mono', monospace; font-size: 8.5pt; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.04em; padding-top: 1px; }
.row dd { color: #f8fafc; }
.spacer { flex: 1; }
.foot { font-family: 'JetBrains Mono', monospace; font-size: 8pt; color: #64748b; }
.temario { list-style: none; }
.temario li {
  display: grid; grid-template-columns: 24mm 1fr; gap: 4mm; padding: 3.6mm 0;
  border-top: 1px solid rgba(255,255,255,0.08);
}
.temario li:last-child { border-bottom: 1px solid rgba(255,255,255,0.08); }
.temario .n { font-family: 'JetBrains Mono', monospace; font-size: 8.5pt; color: #10b981; padding-top: 1mm; }
.temario strong { display: block; color: #f8fafc; font-size: 11pt; margin-bottom: 1mm; }
.temario p { color: #94a3b8; font-size: 10pt; line-height: 1.5; }
.entregable { border-left: 2px solid #10b981; padding-left: 4mm; color: #f8fafc; }
.empresas { color: #cbd5e1; margin-top: 2mm; }
.req { list-style: none; padding: 0; margin: 0; }
.req li { padding: 2.2mm 0 2.2mm 6mm; border-top: 1px solid rgba(255,255,255,0.08); color: #f8fafc; position: relative; }
.req li:last-child { border-bottom: 1px solid rgba(255,255,255,0.08); }
.req li::before { content: "›"; position: absolute; left: 0; color: #10b981; font-weight: 700; }
.contacto { border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 6mm; margin-top: 9mm; }
.contacto .big { color: #f8fafc; font-size: 13pt; font-weight: 700; margin-bottom: 2mm; }
.contacto a { color: #10b981; text-decoration: none; }
.contacto .l { margin-top: 1.5mm; color: #cbd5e1; }
`;

function html(t, rutas, empresas, datos_requisitos) {
  const ruta = rutas.find((r) => r.id === t.ruta);
  const wa =
    "https://wa.me/573232805247?text=" +
    encodeURIComponent("Hola David, me interesa el taller de " + t.titulo);
  const url = "https://codejar.me/cursos/" + t.id;
  const datos = [
    ...(t.fechas ? [["Fechas", t.fechas.texto]] : []),
    ...(t.lugar ? [["Lugar", t.direccion ? `${t.lugar} · ${t.direccion}` : t.lugar]] : []),
    ...(t.horario ? [["Horario", t.horario]] : []),
    ["Duración", t.intensidad ? `4 semanas · ${t.intensidad}` : "4 semanas"],
    ["Formato", "Sesiones prácticas y entrega semanal"],
    ["Cierre", "Proyecto final revisado"],
    ["Otros talleres", "Independiente, no necesitas otro antes"],
    ["Requisitos mínimos", (datos_requisitos || []).join(" · ")],
    ["Stack", t.stack.join(", ")],
  ];
  const top = (extra) => `
    <div class="top">
      <div class="brand"><span>&lt;</span>CodeJar<span>/&gt;</span></div>
      <div class="label">${extra}</div>
    </div>`;
  const etiqueta = esc(`Taller ${t.numero}${ruta ? " · " + ruta.titulo : ""}`);

  return `<!doctype html><html lang="es"><head><meta charset="utf-8">
<title>${esc(t.titulo)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body>
<section class="page">
  ${top(etiqueta)}
  <div class="hero">
    <div class="hero-row"><div class="ico">${icono(t.id)}</div><h1>${esc(t.titulo)}</h1></div>
    <p class="tag">Crear software en la era de la IA</p>
  </div>
  <div class="block"><h2>Enfoque</h2><p class="lead">${esc(t.enfoque)}</p></div>
  <div class="block"><h2>¿Para quién es?</h2><p>${esc(t.paraQuien)}</p></div>
  <dl class="ficha">
    ${datos.map(([k, v]) => `<div class="row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
  </dl>
  <div class="spacer"></div>
  <div class="foot">codejar.me</div>
</section>
<section class="page">
  ${top(esc("Taller " + t.numero))}
  <div class="block" style="margin-top:10mm"><h2>Temario</h2>
    <ol class="temario">
      ${t.semanas
        .map(
          (s, i) =>
            `<li><span class="n">Semana ${i + 1}</span><div><strong>${esc(s.titulo)}</strong><p>${esc(s.contenido)}</p></div></li>`
        )
        .join("")}
    </ol>
  </div>
  <div class="block" style="margin-top:9mm"><h2>Entregable final</h2><p class="entregable">${esc(t.entregable)}</p></div>
  <div class="block" style="margin-top:9mm"><h2>Quién lo enseña</h2>
    <p><strong style="color:#f8fafc">David Murillo</strong>, desarrollador de software con más de 10 años de experiencia.</p>
    <p class="empresas">${empresas.map(esc).join(" · ")}</p>
  </div>
  <div class="spacer"></div>
  <div class="contacto">
    <div class="big">Pide información</div>
    <p class="l">WhatsApp: <a href="${esc(wa)}">323 280 52 47</a></p>
    <p class="l">Curso: <a href="${esc(url)}">codejar.me/cursos/${esc(t.id)}</a></p>
    <p class="l" style="color:#94a3b8">Villavicencio, Meta</p>
  </div>
</section>
</body></html>`;
}

async function main() {
  const { talleres, rutas, requisitosMinimos } = await cargarDatos();
  const empresas = cargarEmpresas();
  fs.mkdirSync(OUT, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "brochures-"));
  const perfil = path.join(tmp, "perfil");
  try {
    for (const t of talleres) {
      const f = path.join(tmp, t.id + ".html");
      const pdf = path.join(OUT, t.id + ".pdf");
      fs.writeFileSync(f, html(t, rutas, empresas, requisitosMinimos));
      execFileSync(
        CHROME,
        [
          "--headless=new",
          "--no-sandbox",
          "--disable-gpu",
          "--no-pdf-header-footer",
          "--virtual-time-budget=8000",
          "--user-data-dir=" + perfil,
          "--print-to-pdf=" + pdf,
          "file://" + f,
        ],
        { stdio: "ignore" }
      );
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  for (const t of talleres) {
    const kb = (fs.statSync(path.join(OUT, t.id + ".pdf")).size / 1024).toFixed(0);
    console.log(`${t.id}.pdf  ${kb} KB`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
