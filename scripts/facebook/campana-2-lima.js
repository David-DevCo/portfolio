// Campaña 2 · variante "Geométrico lima": 14 piezas (Facebook 4:5 y TikTok 9:16).
// Uso: npm run campana-2-lima   (CHROME_PATH para cambiar el binario de Chrome)
// Plantilla: scripts/plantillas/pieza.html (+ lima.css). Vista previa HTML en scripts/plantillas/preview/ (gitignored).
// Salida: public/img/facebook/campana-2/lima/
//   {opc,fullstack-js,flutter-firebase-mvp,servicios}-{facebook,tiktok}.png   geométrico
//   bento-{fullstack-js,flutter-firebase-mvp}-{facebook,tiktok}.png           bento
//   split-servicios-{facebook,tiktok}.png                                     split
// TikTok: nada de texto/CTA en 140 px arriba, 420 px abajo ni 160 px a la derecha (solo bloques decorativos).
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const { ROOT, WA, svg, cargar, temas, si, fi } = require("./campana-2-temas");

const OUT = path.join(ROOT, "public", "img", "facebook", "campana-2", "lima");
const PLANTILLAS = path.join(ROOT, "scripts", "plantillas");
const PREVIEW = path.join(PLANTILLAS, "preview");
const CHROME = process.env.CHROME_PATH || "/usr/bin/google-chrome";

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

// {{x}} con escape HTML, {{{x}}} HTML crudo
const rellenar = (plantilla, v) =>
  plantilla
    .replace(/\{\{\{(\w+)\}\}\}/g, (_, k) => String(v[k] ?? ""))
    .replace(/\{\{(\w+)\}\}/g, (_, k) => esc(v[k] ?? ""));

const CTA = `Escribe al ${WA}`;
const META_CURSO = (j) => `${j.map((x) => x.corto).join(" | ")} | IDEGO · VILLAVICENCIO`.toUpperCase();
const META_SERV = "10+ AÑOS EN PRODUCCIÓN | VILLAVICENCIO O VIRTUAL";

// Escalera de rectángulos: (ancho px, y %, color, opacidad)
const escalera = (capas) =>
  capas.map(([w, y, c, o]) => `<div style="--x:0;--y:${y}%;--w:${w}px;--h:100%;--c:${c};--o:${o}"></div>`).join("");
const BLOQUES = {
  geo: escalera([[290, 0, "#10b981", 0.55], [235, 14, "#10b981", 0.7], [180, 30, "#0b8f63", 0.75], [125, 46, "#0b8f63", 0.85], [70, 62, "#064e3b", 0.85]]),
  bento: escalera([[160, 0, "#10b981", 0.55], [130, 16, "#10b981", 0.7], [100, 32, "#0b8f63", 0.75], [70, 48, "#0b8f63", 0.85], [40, 64, "#064e3b", 0.85]]),
  split: "",
};

const tablero = () => {
  const bar = (hs) => `<div class="barras">${hs.map((h) => `<i style="height:${h}%"></i>`).join("")}</div>`;
  const tarj = (k, n, hs) => `<div class="tarj"><div class="k">${k}</div><div class="n">${n}</div>${bar(hs)}</div>`;
  return (
    `<div class="ok">${svg(fi.FiCheckCircle, "#08130d", 26)}Automatizado</div>` +
    tarj("Inventario", "1.248", [40, 55, 48, 70, 62, 85, 100]) +
    tarj("Pedidos", "86", [30, 45, 70, 55, 80, 65, 95]) +
    tarj("Facturación", "100%", [50, 60, 70, 78, 86, 94, 100]) +
    `<div class="anos">10+ años en producción</div>`
  );
};

function pieza(plantilla, { id, layout, formato, eyebrow, titular, meta, jornadas, curso, icono, vertical, fs }) {
  const tk = formato === "tiktok";
  const w = 1080, h = tk ? 1920 : 1350;
  const html = rellenar(plantilla, {
    css: "../lima.css", ancho: w, alto: h, layout: "v-" + layout, formato,
    eyebrow, titular, meta, cta: CTA, bloques: BLOQUES[layout],
    jornadas: (jornadas || []).map((j) => esc(j.corto)).join("<br>"),
    curso: curso || "", icono: icono || "", tablero: layout === "split" ? tablero() : "",
    vertical: vertical ? "vertical" : "", estilo: fs ? `--fs:${fs}px` : "",
  });
  return { html, w, h };
}

function capturar(html, w, h, salida, nombre) {
  fs.mkdirSync(PREVIEW, { recursive: true });
  const file = path.join(PREVIEW, nombre + ".html");
  fs.writeFileSync(file, html);
  execFileSync(CHROME, [
    "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    `--user-data-dir=${path.join(os.tmpdir(), "campana2-lima-profile")}`, `--window-size=${w},${h}`, "--virtual-time-budget=8000",
    `--screenshot=${salida}`, "file://" + file,
  ], { stdio: "ignore" });
  console.log(path.relative(ROOT, salida));
}

(async () => {
  const datos = await cargar();
  const T = temas(datos);
  const plantilla = fs.readFileSync(path.join(PLANTILLAS, "pieza.html"), "utf8");
  const EYEBROW = {
    opc: "ONE PERSON COMPANY",
    "fullstack-js": "TALLER 01 · WEB FULL STACK",
    "flutter-firebase-mvp": "TALLER 02 · APPS MVP",
    servicios: "SERVICIOS",
  };
  const piezas = [];
  for (const f of ["facebook", "tiktok"]) {
    for (const id of Object.keys(T)) {
      piezas.push({
        id, nombre: `${id}-${f}`, layout: "geo", formato: f, eyebrow: EYEBROW[id], titular: T[id].h1, fs: id === "opc" ? 128 : 0,
        meta: id === "servicios" ? META_SERV : META_CURSO(datos.jornadas),
      });
    }
    const cursos = [
      ["fullstack-js", "Web Full Stack", svg(si.SiJavascript, "#facc15", 54)],
      ["flutter-firebase-mvp", "Apps MVP Flutter", svg(si.SiFlutter, "#47c5fb", 54)],
    ];
    for (const [id, curso, icono] of cursos) {
      piezas.push({
        id, nombre: `bento-${id}-${f}`, layout: "bento", formato: f, eyebrow: EYEBROW[id], titular: T[id].h1,
        meta: "", jornadas: datos.jornadas, curso, icono,
      });
    }
    piezas.push({
      id: "servicios", nombre: `split-servicios-${f}`, layout: "split", formato: f, eyebrow: EYEBROW.servicios,
      titular: "¿Sigues operando en <em>Excel</em>?", meta: META_SERV, vertical: f === "tiktok",
    });
  }
  fs.mkdirSync(OUT, { recursive: true });
  for (const p of piezas) {
    const { html, w, h } = pieza(plantilla, p);
    capturar(html, w, h, path.join(OUT, p.nombre + ".png"), p.nombre);
  }
})();
