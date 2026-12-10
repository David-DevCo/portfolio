// Campaña 2 (One Person Company): piezas para Facebook (4:5) y TikTok (9:16).
// Uso: npm run campana-2   (CHROME_PATH para cambiar el binario de Chrome)
// Salida: public/img/facebook/campana-2/
//   {opc,fullstack-js,flutter-firebase-mvp,servicios}-facebook.png   1080x1350
//   {opc,fullstack-js,flutter-firebase-mvp,servicios}-tiktok.png     1080x1920
// TikTok: zonas seguras. Nada importante en 140 px arriba, 420 px abajo ni 160 px a la derecha.
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const { ROOT, WA, cargar, temas } = require("./campana-2-temas");

const OUT = path.join(ROOT, "public", "img", "facebook", "campana-2");
const CHROME = process.env.CHROME_PATH || "/usr/bin/google-chrome";
const FOTO = "file://" + path.join(ROOT, "public", "img", "about", "me_2026.jpeg");

const BASE = (w, h) => `
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: ${w}px; height: ${h}px; overflow: hidden; background: #090d16; }
body { position: relative; font-family: "Nunito", sans-serif; color: #f8fafc; }
.mono { font-family: "JetBrains Mono", monospace; }
em { font-style: normal; color: #10b981; }
.marca { position: absolute; left: 72px; font-family: "JetBrains Mono", monospace; font-size: 36px; font-weight: 700; }
.marca b { color: #10b981; }
.foto { position: absolute; background: url("${FOTO}") center 30% / cover no-repeat; filter: brightness(0.8);
        -webkit-mask-image: linear-gradient(0deg, transparent 0%, #000 30%), linear-gradient(180deg, transparent 0%, #000 25%), linear-gradient(90deg, transparent 0%, #000 35%);
        -webkit-mask-composite: source-in; }
.bloque { position: absolute; left: 72px; }
h1 { font-weight: 900; text-transform: uppercase; letter-spacing: -3px; line-height: 0.98; text-shadow: 0 2px 22px rgba(9,13,22,0.9); }
.sub { margin-top: 30px; font-weight: 700; color: #cbd5e1; line-height: 1.3; text-shadow: 0 2px 16px rgba(9,13,22,0.95); }
.pts { margin-top: 34px; list-style: none; }
.pts li { display: flex; align-items: center; gap: 16px; font-weight: 800; font-size: 34px; padding: 8px 0; text-shadow: 0 2px 14px rgba(9,13,22,0.95); }
.franja { position: absolute; left: 0; background: #0f1a14; border-top: 3px solid #10b981;
          padding: 26px 72px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.franja .izq { font-size: 28px; font-weight: 800; line-height: 1.3; }
.franja .izq span { color: #cbd5e1; font-weight: 700; }
.franja .der { text-align: right; white-space: nowrap; }
.franja .der small { display: block; font-size: 26px; font-weight: 900; }
.franja .der small b { color: #facc15; }
.franja .der strong { display: block; font-size: 44px; color: #facc15; }
`;

const doc = (w, h, css, body) => `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
<style>${BASE(w, h)}${css}</style></head><body>${body}</body></html>`;

const franja = (tipo, jornadas, w, bottom) => {
  const izq =
    tipo === "curso"
      ? `${jornadas.map((j) => j.corto).join(" · ")}<br><span>Instituto IDEGO</span>`
      : `10+ años en producción<br><span>Diagnóstico gratis</span>`;
  return `<div class="franja" style="bottom:${bottom}px;width:${w}px">
    <div class="izq">${izq}</div>
    <div class="der"><small><b>WhatsApp</b></small><strong class="mono">${WA}</strong></div>
  </div>`;
};

function pieza(tema, formato, jornadas) {
  const tk = formato === "tiktok";
  const w = 1080, h = tk ? 1920 : 1350;
  const ancho = tk ? 848 : 936; // contenido x <= 920 en TikTok
  const fh1 = tk ? 104 : 112;
  const css = `
    .marca { top: ${tk ? 160 : 64}px; }
    .bloque { top: ${tk ? 300 : 190}px; width: ${ancho}px; }
    h1 { font-size: ${fh1}px; }
    .sub { font-size: ${tk ? 38 : 34}px; width: ${tk ? 800 : 800}px; }
    .foto { right: ${tk ? 160 : 0}px; ${tk ? "top: 1010px; height: 340px; width: 400px; -webkit-mask-image: linear-gradient(0deg, transparent 0%, #000 25%), linear-gradient(180deg, transparent 0%, #000 25%), linear-gradient(90deg, transparent 0%, #000 35%), linear-gradient(270deg, transparent 0%, #000 20%);" : "bottom: 150px; width: 440px; height: 340px;"} }
    .franja { ${tk ? "padding-right: 160px;" : ""} }`;
  const fotoBox = `<div class="foto"></div>`;
  const body = `${fotoBox}<div class="marca"><b>&lt;</b>CodeJar<b>/&gt;</b></div>
  <div class="bloque">
    <h1>${tema.h1}</h1>
    <p class="sub">${tema.sub}</p>
    <ul class="pts">${tema.pts.map(([i, t]) => `<li>${i}<span>${t}</span></li>`).join("")}</ul>
  </div>
  ${franja(tema.franja, jornadas, tk ? 920 + 160 : 1080, tk ? 420 : 0)}`;
  return { html: doc(w, h, css, body), w, h };
}

function capturar(html, w, h, salida, tmp, nombre) {
  const file = path.join(tmp, nombre + ".html");
  fs.writeFileSync(file, html);
  execFileSync(CHROME, [
    "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    `--user-data-dir=${path.join(tmp, "profile")}`, `--window-size=${w},${h}`, "--virtual-time-budget=8000",
    `--screenshot=${salida}`, "file://" + file,
  ], { stdio: "ignore" });
  console.log(path.relative(ROOT, salida));
}

(async () => {
  const datos = await cargar();
  const T = temas(datos);
  fs.mkdirSync(OUT, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "campana2-"));
  try {
    for (const [id, tema] of Object.entries(T)) {
      for (const f of ["facebook", "tiktok"]) {
        const { html, w, h } = pieza(tema, f, datos.jornadas);
        capturar(html, w, h, path.join(OUT, `${id}-${f}.png`), tmp, `${id}-${f}`);
      }
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
})();
