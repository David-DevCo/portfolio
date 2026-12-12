// Imágenes para la página de Facebook de CodeJar.
// Uso: npm run facebook   (CHROME_PATH para cambiar el binario de Chrome)
// Salida en public/img/anuncios/marca/:
//   perfil.png  720x720   (Facebook la recorta en círculo: todo va dentro del círculo central)
//   portada.png 1640x924  (móvil la muestra completa; escritorio muestra la franja central
//                          de ~1640x624, por eso lo importante va entre y=150 y y=774)
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..", "..");
const OUT = path.join(ROOT, "public", "img", "anuncios", "marca");
const CHROME = process.env.CHROME_PATH || "/usr/bin/google-chrome";
const FOTO = "file://" + path.join(ROOT, "public", "img", "about", "me_2026.jpeg");

async function cargarTaller(id) {
  const src = fs.readFileSync(path.join(ROOT, "src", "data", "talleres.js"), "utf8");
  const { talleres } = await import("data:text/javascript," + encodeURIComponent(src));
  return talleres.find((t) => t.id === id);
}

const FUENTES =
  '<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">';

const perfil = () => `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">${FUENTES}
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 720px; height: 720px; overflow: hidden; background: #090d16; }
  body { display: flex; flex-direction: column; align-items: center; justify-content: center;
         font-family: "JetBrains Mono", monospace; color: #f8fafc; }
  .sim { font-size: 200px; font-weight: 700; letter-spacing: -14px; line-height: 1; }
  .sim b { color: #10b981; }
  .nom { margin-top: 26px; font-size: 64px; font-weight: 700; letter-spacing: -1px; }
  .linea { width: 120px; height: 6px; background: #facc15; margin-top: 30px; }
</style></head><body>
  <div class="sim"><b>&lt;/&gt;</b></div>
  <div class="nom">CodeJar</div>
  <div class="linea"></div>
</body></html>`;

const portada = (t) => `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">${FUENTES}
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1640px; height: 924px; overflow: hidden; background: #090d16; }
  body { position: relative; font-family: "Nunito", sans-serif; color: #f8fafc; }
  .mono { font-family: "JetBrains Mono", monospace; }

  .foto { position: absolute; right: 0; top: 0; width: 760px; height: 924px;
          background: url("${FOTO}") center 34% / cover no-repeat; filter: brightness(0.9);
          -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 45%); }

  .izq { position: absolute; left: 110px; top: 175px; width: 920px; }
  .marca { font-size: 44px; font-weight: 700; }
  .marca b { color: #10b981; }
  h1 { margin-top: 30px; font-size: 104px; line-height: 0.98; font-weight: 900; letter-spacing: -3px; }
  h1 em { font-style: normal; color: #10b981; }
  .sub { margin-top: 30px; font-size: 34px; font-weight: 700; color: #cbd5e1; line-height: 1.3; }

  .curso { position: absolute; left: 110px; top: 640px; display: flex; align-items: stretch; }
  .curso .tag { background: #facc15; color: #1a1503; font-weight: 900; font-size: 26px; padding: 14px 20px;
                text-transform: uppercase; display: flex; align-items: center; }
  .curso .txt { background: #111827; border: 2px solid rgba(255,255,255,0.1); border-left: 0;
                padding: 12px 22px; font-size: 27px; font-weight: 800; display: flex; align-items: center; }
  .curso .txt span { color: #94a3b8; font-weight: 700; margin-left: 10px; }

  .wa { position: absolute; right: 110px; top: 612px; text-align: right;
        text-shadow: 0 2px 18px rgba(9,13,22,0.95); }
  .wa small { display: block; font-size: 24px; font-weight: 800; text-transform: uppercase; }
  .wa strong { display: block; font-size: 46px; color: #facc15; margin-top: 4px; }
</style></head><body>
  <div class="foto"></div>
  <div class="izq">
    <div class="marca mono"><b>&lt;</b>CodeJar<b>/&gt;</b></div>
    <h1>Crear software en la era de la <em>IA</em></h1>
    <p class="sub">Cursos de programación y desarrollo de software a la medida · Villavicencio</p>
  </div>
  <div class="curso">
    <div class="tag">Inicio 4 de enero</div>
    <div class="txt">${t.tituloCorto}</div>
  </div>
  <div class="wa"><small>WhatsApp</small><strong class="mono">323 280 52 47</strong></div>
</body></html>`;

function capturar(html, ancho, alto, salida, tmp, nombre) {
  const file = path.join(tmp, nombre + ".html");
  fs.writeFileSync(file, html);
  execFileSync(CHROME, [
    "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
    "--allow-file-access-from-files",
    `--user-data-dir=${path.join(tmp, "profile")}`,
    `--window-size=${ancho},${alto}`, "--virtual-time-budget=8000",
    `--screenshot=${salida}`, "file://" + file,
  ], { stdio: "ignore" });
  console.log(path.relative(ROOT, salida), Math.round(fs.statSync(salida).size / 1024) + " KB");
}

(async () => {
  const t = await cargarTaller("flutter-agentes-ia");
  fs.mkdirSync(OUT, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "facebook-"));
  try {
    capturar(perfil(), 720, 720, path.join(OUT, "perfil.png"), tmp, "perfil");
    capturar(portada(t), 1640, 924, path.join(OUT, "portada.png"), tmp, "portada");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
})();
