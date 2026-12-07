// Genera la imagen Open Graph (1200x630) con Chrome headless.
// Uso: npm run og   (CHROME_PATH para cambiar el binario de Chrome)
// Salida: public/img/og/codejar.png
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..", "..");
const OUT = path.join(ROOT, "public", "img", "og");
const CHROME = process.env.CHROME_PATH || "/usr/bin/google-chrome";

const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;900&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; background: #090d16; overflow: hidden; }
  body { font-family: "Nunito", sans-serif; color: #f8fafc; position: relative; }
  .marca { position: absolute; left: 80px; top: 64px; font-family: "JetBrains Mono", monospace;
           font-size: 44px; font-weight: 700; }
  .marca b { color: #10b981; font-weight: 700; }
  .tag { position: absolute; left: 80px; top: 170px; background: #facc15; color: #1a1503;
         font-weight: 900; font-size: 22px; letter-spacing: 0.5px; padding: 8px 16px; text-transform: uppercase; }
  h1 { position: absolute; left: 80px; top: 232px; width: 1040px; font-size: 104px; line-height: 1;
       font-weight: 900; letter-spacing: -2.5px; }
  h1 em { font-style: normal; color: #10b981; }
  .sub { position: absolute; left: 80px; top: 480px; width: 1080px; font-size: 28px; line-height: 1.35;
         color: #cbd5e1; font-weight: 700; }
  .sitio { position: absolute; left: 80px; bottom: 48px; font-family: "JetBrains Mono", monospace;
           font-size: 24px; color: #94a3b8; }
  .barra { position: absolute; left: 0; top: 0; bottom: 0; width: 14px; background: #10b981; }
</style></head><body>
  <div class="barra"></div>
  <div class="marca">&lt;<b>CodeJar</b>/&gt;</div>
  <div class="tag">Villavicencio, Meta</div>
  <h1>Crear software<br>en la era de la <em>IA</em></h1>
  <div class="sub">Cursos de programación y desarrollo de software a la medida · Villavicencio</div>
  <div class="sitio">codejar.me</div>
</body></html>`;

fs.mkdirSync(OUT, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "og-"));
try {
  const file = path.join(tmp, "og.html");
  fs.writeFileSync(file, html);
  const out = path.join(OUT, "codejar.png");
  execFileSync(CHROME, [
    "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
    `--user-data-dir=${path.join(tmp, "profile")}`,
    "--window-size=1200,630", "--virtual-time-budget=8000",
    `--screenshot=${out}`, "file://" + file,
  ], { stdio: "ignore" });
  console.log(path.relative(ROOT, out), Math.round(fs.statSync(out).size / 1024) + " KB");
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
