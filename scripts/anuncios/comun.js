// Helpers compartidos para piezas lima: relleno de plantilla y captura con Chrome.
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const { ROOT } = require("../facebook/campana-2-temas");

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

// Escalera de rectángulos: (ancho px, y %, color, opacidad)
const escalera = (capas) =>
  capas.map(([w, y, c, o]) => `<div style="--x:0;--y:${y}%;--w:${w}px;--h:100%;--c:${c};--o:${o}"></div>`).join("");
const BLOQUES = {
  geo: escalera([[290, 0, "#10b981", 0.55], [235, 14, "#10b981", 0.7], [180, 30, "#0b8f63", 0.75], [125, 46, "#0b8f63", 0.85], [70, 62, "#064e3b", 0.85]]),
  bento: escalera([[160, 0, "#10b981", 0.55], [130, 16, "#10b981", 0.7], [100, 32, "#0b8f63", 0.75], [70, 48, "#0b8f63", 0.85], [40, 64, "#064e3b", 0.85]]),
  split: "",
};

const cargarPlantilla = () => fs.readFileSync(path.join(PLANTILLAS, "pieza.html"), "utf8");

function pieza(plantilla, { layout, formato, eyebrow, titular, subtexto, meta, cta, jornadas, curso, icono, tablero, vertical, tam }) {
  const tk = formato === "tiktok";
  const w = 1080, h = tk ? 1920 : 1350;
  const html = rellenar(plantilla, {
    css: "../lima.css", ancho: w, alto: h, layout: "v-" + layout, formato,
    eyebrow, titular, subtexto: subtexto || "", meta, cta, bloques: BLOQUES[layout],
    jornadas: (jornadas || []).map((j) => esc(j.corto)).join("<br>"),
    curso: curso || "", icono: icono || "", tablero: tablero || "",
    vertical: vertical ? "vertical" : "", estilo: tam ? `--fs:${tam}px` : "",
  });
  return { html, w, h };
}

function capturar(html, w, h, salida, nombre) {
  fs.mkdirSync(PREVIEW, { recursive: true });
  fs.mkdirSync(path.dirname(salida), { recursive: true });
  const file = path.join(PREVIEW, nombre + ".html");
  fs.writeFileSync(file, html);
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), "lima-profile-"));
  try {
  execFileSync(CHROME, [
    "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    `--user-data-dir=${perfil}`, "--run-all-compositor-stages-before-draw", `--window-size=${w},${h}`, "--virtual-time-budget=8000",
    `--screenshot=${salida}`, "file://" + file,
  ], { stdio: "ignore" });
  } finally { fs.rmSync(perfil, { recursive: true, force: true }); }
  console.log(path.relative(ROOT, salida));
}

module.exports = { esc, rellenar, BLOQUES, cargarPlantilla, pieza, capturar };
