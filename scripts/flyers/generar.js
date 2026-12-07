// Genera la pieza para redes (1080x1350, 4:5) del taller 01 (Flutter + agentes de IA).
// Uso: npm run flyers   (CHROME_PATH para cambiar el binario de Chrome)
// Salida: public/img/flyers/flutter-agentes-ia.png
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const si = require("react-icons/si");
const fi = require("react-icons/fi");

const ROOT = path.resolve(__dirname, "..", "..");
const OUT = path.join(ROOT, "public", "img", "flyers");
const CHROME = process.env.CHROME_PATH || "/usr/bin/google-chrome";
const FOTO = path.join(ROOT, "public", "img", "about", "me_2026.jpeg");

const svg = (Icon, color, size = 46) =>
  renderToStaticMarkup(React.createElement(Icon, { size, color }));

async function cargarTaller(id) {
  const src = fs.readFileSync(path.join(ROOT, "src", "data", "talleres.js"), "utf8");
  const { talleres } = await import("data:text/javascript," + encodeURIComponent(src));
  return talleres.find((t) => t.id === id);
}

const html = (t) => {
  const fecha = t.fechas ? t.fechas.texto : "Pide fechas por WhatsApp";
  const fotoUrl = "file://" + FOTO;
  const logos = [
    [si.SiFlutter, "#47c5fb", "Flutter"],
    [si.SiDart, "#2cb7f6", "Dart"],
    [si.SiVisualstudiocode, "#3ea6ff", "VS Code"],
    [fi.FiCpu, "#d97757", "Claude Code"],
  ];
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;800;900&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1080px; height: 1350px; background: #090d16; overflow: hidden; }
  body { font-family: "Nunito", sans-serif; color: #f8fafc; position: relative; }
  .mono { font-family: "JetBrains Mono", monospace; }

  /* Foto a la derecha, fundida con el fondo; el texto va a la izquierda, fuera de la foto */
  .foto {
    position: absolute; right: 0; top: 290px; width: 640px; height: 770px;
    background: url("${fotoUrl}") center 30% / cover no-repeat;
    filter: saturate(0.9) contrast(1.05) brightness(0.92);
    -webkit-mask-image:
      linear-gradient(90deg, transparent 0%, #000 40%),
      linear-gradient(0deg, transparent 0%, #000 20%),
      linear-gradient(180deg, transparent 0%, #000 16%);
    -webkit-mask-composite: source-in;
    mask-composite: intersect;
  }

  .top { position: absolute; left: 72px; right: 72px; top: 64px;
         display: flex; justify-content: space-between; align-items: center; }
  .marca { font-size: 34px; font-weight: 700; }
  .marca b { color: #10b981; font-weight: 700; }
  .sitio { font-size: 26px; color: #94a3b8; }

  .tag { position: absolute; left: 72px; top: 150px; background: #facc15; color: #1a1503;
         font-weight: 900; font-size: 32px; letter-spacing: 0.5px; padding: 10px 18px;
         text-transform: uppercase; }

  h1 { position: absolute; left: 72px; top: 246px; width: 640px;
       font-size: 100px; line-height: 0.96; font-weight: 900; letter-spacing: -2.5px;
       text-shadow: 0 2px 24px rgba(9,13,22,0.9); }
  h1 em { font-style: normal; color: #10b981; }

  .gancho { text-shadow: 0 2px 16px rgba(9,13,22,0.95); position: absolute; left: 72px; top: 556px; width: 580px;
            font-size: 36px; line-height: 1.28; color: #cbd5e1; font-weight: 700; }
  .gancho b { color: #f8fafc; }

  /* Herramientas en una fila compacta */
  .logos { position: absolute; left: 72px; top: 776px; display: flex; gap: 14px; }
  .logos .c { width: 70px; height: 70px; border-radius: 50%; background: #111827;
              border: 2px solid rgba(255,255,255,0.12); display: flex; align-items: center; justify-content: center; }
  .herr { position: absolute; left: 72px; top: 866px; font-size: 27px; color: #cbd5e1; }
  .roles { position: absolute; left: 72px; top: 912px; font-size: 28px; color: #10b981; font-weight: 700; }

  /* Franja inferior, con margen de seguridad abajo */
  .franja { position: absolute; left: 0; right: 0; bottom: 0; height: 320px; background: #0f1a14;
            border-top: 3px solid #10b981; padding: 32px 72px 0; }
  .fila1 { display: flex; align-items: center; gap: 30px; }
  .semanas { display: flex; align-items: center; gap: 14px; }
  .semanas .n { font-size: 104px; font-weight: 900; color: #10b981; line-height: 0.8; }
  .semanas .t { font-size: 38px; font-weight: 900; line-height: 1; text-transform: uppercase; }
  .semanas .t small { white-space: nowrap; display: block; font-size: 26px; font-weight: 700; color: #cbd5e1; text-transform: none; }
  .sep { width: 3px; height: 96px; background: rgba(255,255,255,0.18); }
  .wa .k { white-space: nowrap; font-size: 32px; font-weight: 900; line-height: 1.1; }
  .wa .k span { color: #facc15; }
  .wa .num { font-size: 50px; font-weight: 700; color: #facc15; margin-top: 6px; }
  .fila2 { margin-top: 22px; border-top: 1px solid rgba(255,255,255,0.12); padding-top: 16px;
           font-size: 27px; font-weight: 700; line-height: 1.35; white-space: nowrap; }
  .fila2 .dir { color: #f8fafc; }
  .fila2 .cupos { color: #facc15; }
</style></head>
<body>
  <div class="foto"></div>

  <div class="top">
    <div class="marca mono"><b>&lt;</b>CodeJar<b>/&gt;</b></div>
    <div class="sitio mono">codejar.me/cursos/${t.id}</div>
  </div>

  <div class="tag">Inicio: 4 de enero al 29 de enero</div>

  <h1>Tu primera app móvil en <em>4 semanas</em></h1>
  <p class="gancho">No solo le pidas código a la IA: <b>crea tu app y entiende cómo funciona por dentro.</b></p>

  <div class="logos">
    ${logos.map(([I, c]) => `<div class="c">${svg(I, c, 36)}</div>`).join("")}
  </div>
  <div class="herr mono">${logos.map(([, , n]) => n).join(" · ")}</div>
  <div class="roles mono">Orquestador · Lector · Implementador</div>

  <div class="franja">
    <div class="fila1">
      <div class="semanas"><div class="n">80</div><div class="t">Horas<small>en 4 semanas</small></div></div>
      <div class="sep"></div>
      <div class="wa"><div class="k">Escribe <span>“FLUTTER”</span> al WhatsApp</div><div class="num mono">323 280 52 47</div></div>
    </div>
    <div class="fila2">
      <div class="dir">Presencial · ${t.lugar} · ${t.direccion}</div><div><span class="cupos">Cupos limitados</span> · Lun a vie, 4 h diarias</div>
    </div>
  </div>
</body></html>`;
};

(async () => {
  const t = await cargarTaller("flutter-agentes-ia");
  fs.mkdirSync(OUT, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "flyer-"));
  try {
    const file = path.join(tmp, "flyer.html");
    fs.writeFileSync(file, html(t));
    const out = path.join(OUT, `${t.id}.png`);
    execFileSync(CHROME, [
      "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
      "--allow-file-access-from-files",
      `--user-data-dir=${path.join(tmp, "profile")}`,
      "--window-size=1080,1350", "--virtual-time-budget=8000",
      `--screenshot=${out}`, "file://" + file,
    ], { stdio: "ignore" });
    console.log(path.relative(ROOT, out), Math.round(fs.statSync(out).size / 1024) + " KB");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
})();
