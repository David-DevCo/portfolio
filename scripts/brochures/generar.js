// Genera un brochure PDF (A4, 2 páginas) por taller con Chrome headless.
// Uso: npm run brochures   (CHROME_PATH para cambiar el binario de Chrome)
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..", "..");
const OUT = path.join(ROOT, "public", "brochures");
const CHROME = process.env.CHROME_PATH || "/usr/bin/google-chrome";

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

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

const PLANTILLAS = path.join(ROOT, "scripts", "plantillas");
const PREVIEW = path.join(PLANTILLAS, "preview");

// Rellena la plantilla: {{x}} con escape HTML, {{{x}}} como HTML crudo
function rellenar(plantilla, valores) {
  return plantilla
    .replace(/\{\{\{(\w+)\}\}\}/g, (_, k) => String(valores[k] ?? ""))
    .replace(/\{\{(\w+)\}\}/g, (_, k) => esc(valores[k] ?? ""));
}

function valoresDe(t, rutas, empresas, requisitos, horarios) {
  const ruta = rutas.find((r) => r.id === t.ruta);
  const wa =
    "https://wa.me/573232805247?text=" +
    encodeURIComponent("Hola David, me interesa el taller de " + t.titulo);
  const quitaDias = (h) => h.replace(/^Lunes a viernes,\s*/, "").replace(/\s*([ap])\. m\./g, " $1. m.");
  const tarjeta = (k, v, extra = "") =>
    `<div class="${extra}"><div class="k">${esc(k)}</div><div class="v">${v}</div></div>`;
  const ficha = [
    tarjeta("Duración", `4 semanas · ${esc((t.intensidad || "80 horas").replace(/\s*horas/, " h"))}`, "oscura"),
    tarjeta(
      "Jornadas",
      horarios.map((h) => `${esc(h.titulo.replace("Jornada ", ""))} ${esc(quitaDias(h.horario))}`).join("<br>") +
        "<small>Sujetas a cupo</small>"
    ),
    tarjeta(
      "Lugar",
      esc(t.lugar || "") + (t.direccion ? `<small>${esc(t.direccion)}</small>` : ""),
      "ancha"
    ),
    tarjeta("Requisitos", requisitos.map(esc).join("<br>"), "ancha"),
    tarjeta("Stack", t.stack.map(esc).join(" · "), "ancha"),
  ].join("");
  const temario = t.semanas
    .map(
      (s, i) =>
        `<li><span class="n">Semana ${i + 1}</span><div><strong>${esc(s.titulo)}</strong><p>${esc(s.contenido)}</p></div></li>`
    )
    .join("");
  return {
    css: "../lima.css",
    titulo: t.titulo,
    etiqueta: `Taller ${t.numero}${ruta ? " · " + ruta.titulo : ""}`,
    enfoque: t.enfoque,
    paraQuien: t.paraQuien,
    entregable: t.entregable,
    wa,
    urlTexto: "codejar.me/cursos/" + t.id,
    ficha,
    temario,
    empresas: empresas.map((e) => `<span>${esc(e)}</span>`).join(""),
  };
}

// Versión web autocontenida: CSS inlineado, estilos solo-pantalla y enlaces con target="_top"
const WEB_CSS = `
@media screen {
  html { background: #e5e7eb; }
  body { background: #e5e7eb; padding: 12px 0 24px; }
  .page { margin: 0 auto 16px; box-shadow: 0 6px 24px rgba(0, 0, 0, 0.18); flex-shrink: 0; }
  .page:last-child { margin-bottom: 0; }
}
`;
const WEB_JS = `<script>
(function () {
  function ajustar() {
    var z = Math.min(1, (window.innerWidth - 24) / 794);
    document.documentElement.style.zoom = z;
  }
  ajustar();
  window.addEventListener("resize", ajustar);
})();
</script>`;

function versionWeb(html, lima) {
  return html
    .replace(/<link rel="stylesheet" href="[^"]*">/, () => `<style>\n${lima}\n</style>`)
    .replace("</style></head>", () => `${WEB_CSS}</style></head>`)
    .replace(/<a (class="cta" )?href="/g, (m) => m.replace("<a ", '<a target="_top" '))
    .replace("</body>", () => `${WEB_JS}</body>`);
}

async function main() {
  const { talleresActivos: talleres, rutas, requisitosMinimos, horariosDisponibles } = await cargarDatos();
  const plantilla = fs.readFileSync(path.join(PLANTILLAS, "brochure.html"), "utf8");
  fs.mkdirSync(PREVIEW, { recursive: true });
  const empresas = cargarEmpresas();
  const lima = fs.readFileSync(path.join(PLANTILLAS, "lima.css"), "utf8");
  fs.mkdirSync(OUT, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "brochures-"));
  const perfil = path.join(tmp, "perfil");
  try {
    for (const t of talleres) {
      const f = path.join(PREVIEW, t.id + ".html");
      const pdf = path.join(OUT, t.id + ".pdf");
      const html = rellenar(plantilla, valoresDe(t, rutas, empresas, requisitosMinimos, horariosDisponibles));
      fs.writeFileSync(f, html);
      fs.writeFileSync(path.join(OUT, t.id + ".html"), versionWeb(html, lima));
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
