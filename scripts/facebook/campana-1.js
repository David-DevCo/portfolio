// Campaña 1 de Facebook/Instagram: Taller 01 (app móvil con Flutter y agentes de IA).
// Uso: npm run campana-1   (CHROME_PATH para cambiar el binario de Chrome)
// Salida: public/img/anuncios/archivo/campana-1/
//   a-oferta.png, b-dolor.png, c-resultado.png   1080x1080 (feed, prueba A/B/C)
//   carrusel-1..5.png                             1080x1080
//   historia.png                                  1080x1920 (Stories/Reels, zonas seguras)
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const si = require("react-icons/si");
const fi = require("react-icons/fi");

const ROOT = path.resolve(__dirname, "..", "..");
const OUT = path.join(ROOT, "public", "img", "anuncios", "archivo", "campana-1");
const CHROME = process.env.CHROME_PATH || "/usr/bin/google-chrome";
const FOTO = "file://" + path.join(ROOT, "public", "img", "about", "me_2026.jpeg");
const WA = "323 280 52 47";

const svg = (Icon, color, size) => renderToStaticMarkup(React.createElement(Icon, { size, color }));

async function cargar() {
  const src = fs.readFileSync(path.join(ROOT, "src", "data", "talleres.js"), "utf8");
  const m = await import("data:text/javascript," + encodeURIComponent(src));
  return { t: m.talleres.find((x) => x.id === "flutter-agentes-ia"), req: m.requisitosMinimos };
}

const BASE = (w, h) => `
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: ${w}px; height: ${h}px; overflow: hidden; background: #090d16; }
body { position: relative; font-family: "Nunito", sans-serif; color: #f8fafc; }
.mono { font-family: "JetBrains Mono", monospace; }
em { font-style: normal; color: #10b981; }
.marca { position: absolute; left: 72px; top: 64px; font-family: "JetBrains Mono", monospace; font-size: 36px; font-weight: 700; }
.marca b { color: #10b981; }
.tag { display: inline-block; background: #facc15; color: #1a1503; font-weight: 900; font-size: 32px;
       padding: 10px 20px; text-transform: uppercase; }
.foto { position: absolute; background: url("${FOTO}") center 32% / cover no-repeat; filter: brightness(0.92);
        -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 40%), linear-gradient(0deg, transparent 0%, #000 22%), linear-gradient(180deg, transparent 0%, #000 14%);
        -webkit-mask-composite: source-in; }
.franja { position: absolute; left: 0; right: 0; bottom: 0; background: #0f1a14; border-top: 3px solid #10b981;
          padding: 28px 72px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.franja .izq { font-size: 28px; font-weight: 800; line-height: 1.3; }
.franja .izq span { color: #cbd5e1; font-weight: 700; }
.franja .der { text-align: right; white-space: nowrap; }
.franja .der small { display: block; font-size: 26px; font-weight: 900; }
.franja .der small b { color: #facc15; }
.franja .der strong { display: block; font-size: 46px; color: #facc15; }
.num { position: absolute; right: 72px; top: 70px; font-size: 30px; color: #64748b; }
`;

const doc = (w, h, css, body) => `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
<style>${BASE(w, h)}${css}</style></head><body>${body}</body></html>`;

const MARCA = `<div class="marca"><b>&lt;</b>CodeJar<b>/&gt;</b></div>`;
const FRANJA = (t) => `<div class="franja">
  <div class="izq">80 horas · Lun a vie, 4 h<br><span>Presencial · ${t.lugar}</span></div>
  <div class="der"><small>Escribe <b>“FLUTTER”</b> al WhatsApp</small><strong class="mono">${WA}</strong></div>
</div>`;

// ---------- Anuncios 1080x1080 ----------
const aOferta = (t) =>
  doc(1080, 1080, `
  .foto { right: 0; top: 150px; width: 560px; height: 760px; }
  .tag { position: absolute; left: 72px; top: 150px; }
  h1 { position: absolute; left: 72px; top: 238px; width: 620px; font-size: 104px; line-height: 0.95; font-weight: 900; letter-spacing: -3px;
       text-shadow: 0 2px 22px rgba(9,13,22,0.9); }
  .sub { position: absolute; left: 72px; top: 590px; width: 560px; font-size: 34px; font-weight: 700; color: #cbd5e1; line-height: 1.3;
         text-shadow: 0 2px 16px rgba(9,13,22,0.95); }
  .sub b { color: #f8fafc; }`,
  `<div class="foto"></div>${MARCA}
  <div class="tag">Inicio: 4 de enero</div>
  <h1>Tu primera app móvil en <em>4 semanas</em></h1>
  <p class="sub">Con Flutter y <b>agentes de IA</b>, entendiendo cómo funciona por dentro.</p>
  ${FRANJA(t)}`);

const bDolor = (t) =>
  doc(1080, 1080, `
  .q { position: absolute; left: 72px; right: 72px; top: 170px; font-size: 84px; line-height: 1.02; font-weight: 900; letter-spacing: -2px; }
  .r { position: absolute; left: 72px; right: 72px; top: 560px; font-size: 40px; line-height: 1.3; font-weight: 700; color: #cbd5e1; }
  .r b { color: #f8fafc; }
  .roles { position: absolute; left: 72px; top: 770px; font-size: 30px; color: #10b981; font-weight: 700; }`,
  `${MARCA}
  <p class="q">¿Le pides código a la IA y <em>no entiendes</em> qué hace?</p>
  <p class="r">En 4 semanas creas <b>tu primera app móvil</b> con Flutter y aprendes a <b>dirigir agentes de IA</b> sin perder el control.</p>
  <div class="roles mono">Orquestador · Lector · Implementador</div>
  ${FRANJA(t)}`);

const telefono = (w, h, escala = 1) => `
  <div class="tel" style="width:${w}px;height:${h}px;transform:scale(${escala})">
    <div class="pant">
      <div class="barra mono">Mi app</div>
      ${["Pedidos", "Clientes", "Inventario", "Reportes"]
        .map((x, i) => `<div class="item"><span class="pt" style="background:${["#10b981", "#47c5fb", "#facc15", "#f87171"][i]}"></span>${x}</div>`)
        .join("")}
      <div class="btn">+ Nuevo</div>
    </div>
  </div>`;
const TEL_CSS = `
  .tel { position: absolute; border: 10px solid #1f2937; border-radius: 48px; background: #0b1220; padding: 18px; transform-origin: top left; }
  .pant { width: 100%; height: 100%; border-radius: 30px; background: #f8fafc; color: #0f172a; padding: 26px 22px; position: relative; overflow: hidden; }
  .barra { font-size: 28px; font-weight: 700; padding-bottom: 18px; border-bottom: 2px solid #e2e8f0; margin-bottom: 14px; }
  .item { display: flex; align-items: center; gap: 16px; font-size: 28px; font-weight: 800; padding: 18px 6px; border-bottom: 2px solid #e2e8f0; }
  .pt { width: 22px; height: 22px; border-radius: 50%; }
  .btn { position: absolute; left: 22px; right: 22px; bottom: 26px; background: #10b981; color: #052e1d; text-align: center;
         font-size: 28px; font-weight: 900; padding: 18px; border-radius: 14px; }`;

const cResultado = (t) =>
  doc(1080, 1080, `${TEL_CSS}
  .tel { left: 690px; top: 150px; }
  h1 { position: absolute; left: 72px; top: 170px; width: 580px; font-size: 86px; line-height: 0.98; font-weight: 900; letter-spacing: -2px; }
  .sub { position: absolute; left: 72px; top: 560px; width: 560px; font-size: 34px; font-weight: 700; color: #cbd5e1; line-height: 1.3; }
  .ic { position: absolute; left: 72px; top: 730px; display: flex; gap: 14px; }
  .ic div { width: 72px; height: 72px; border-radius: 50%; background: #111827; border: 2px solid rgba(255,255,255,0.12);
            display: flex; align-items: center; justify-content: center; }`,
  `${MARCA}
  <h1>Termina enero con <em>tu app</em> en tu celular</h1>
  <p class="sub">La construyes tú, con Flutter y un equipo de agentes de IA. Inicio: 4 de enero.</p>
  <div class="ic">
    <div>${svg(si.SiFlutter, "#47c5fb", 36)}</div><div>${svg(si.SiDart, "#2cb7f6", 36)}</div>
    <div>${svg(si.SiVisualstudiocode, "#3ea6ff", 36)}</div><div>${svg(fi.FiCpu, "#d97757", 36)}</div>
  </div>
  ${telefono(330, 640)}
  ${FRANJA(t)}`);

// ---------- Carrusel 1080x1080 ----------
const tarjeta = (n, cuerpo, css = "") =>
  doc(1080, 1080, css, `${MARCA}<div class="num mono">${n} / 5</div>${cuerpo}`);

const carrusel = (t, req) => [
  tarjeta(1, `
    <div style="position:absolute;left:72px;right:72px;top:220px">
      <div class="tag">Inicio: 4 de enero</div>
      <h1 style="margin-top:36px;font-size:112px;line-height:0.95;font-weight:900;letter-spacing:-3px">Tu primera app móvil en <em>4 semanas</em></h1>
      <p style="margin-top:40px;font-size:38px;font-weight:700;color:#cbd5e1">Desliza para ver cómo →</p>
    </div>`),
  tarjeta(2, `
    <div style="position:absolute;left:72px;right:72px;top:190px">
      <p class="mono" style="font-size:32px;color:#10b981">QUÉ APRENDES</p>
      ${t.semanas
        .map(
          (s, i) => `<div class="sem"><span class="mono">Semana ${i + 1}</span><strong>${s.titulo}</strong></div>`
        )
        .join("")}
    </div>`, `.sem { padding: 24px 0; border-top: 2px solid rgba(255,255,255,0.1); }
              .sem:last-child { border-bottom: 2px solid rgba(255,255,255,0.1); }
              .sem span { display:block; font-size: 28px; color:#10b981; }
              .sem strong { font-size: 46px; font-weight: 800; line-height: 1.15; }`),
  tarjeta(3, `
    <div style="position:absolute;left:72px;right:72px;top:200px">
      <h2 style="font-size:84px;line-height:1;font-weight:900;letter-spacing:-2px">Un equipo de <em>3 agentes de IA</em></h2>
      ${[["Orquestador", "decide y revisa"], ["Lector", "explora el código"], ["Implementador", "escribe los cambios"]]
        .map(([r, d], i) => `<div class="rol"><span class="mono">0${i + 1}</span><div><strong>${r}</strong><small>${d}</small></div></div>`)
        .join("")}
    </div>`, `.rol { display:flex; gap: 30px; align-items:center; padding: 26px 0; border-top: 2px solid rgba(255,255,255,0.1); margin-top: 0; }
              .rol:first-of-type { margin-top: 50px; }
              .rol span { font-size: 34px; color:#10b981; }
              .rol strong { display:block; font-size: 54px; font-weight: 900; }
              .rol small { font-size: 34px; color:#cbd5e1; }`),
  tarjeta(4, `
    <div style="position:absolute;left:72px;right:72px;top:190px">
      <h2 style="font-size:80px;line-height:1;font-weight:900;letter-spacing:-2px">Entiendes cómo funciona <em>internet</em></h2>
      <div class="flujo">
        <div class="nodo">${svg(fi.FiSmartphone, "#f8fafc", 64)}<span class="mono">Tu app</span></div>
        <div class="fl mono">↓ HTTP · JSON</div>
        <div class="nodo">${svg(fi.FiServer, "#f8fafc", 64)}<span class="mono">API</span></div>
        <div class="fl mono">↓ datos</div>
        <div class="nodo">${svg(fi.FiCloud, "#10b981", 64)}<span class="mono">Nube</span></div>
      </div>
    </div>`, `.flujo { margin-top: 50px; display:flex; flex-direction:column; gap: 12px; }
              .nodo { display:flex; align-items:center; gap: 30px; padding: 22px 30px; border: 2px solid rgba(255,255,255,0.14); border-radius: 12px; background:#111827; }
              .nodo span { font-size: 40px; font-weight: 700; }
              .fl { font-size: 30px; color:#10b981; padding-left: 50px; }`),
  tarjeta(5, `
    <div style="position:absolute;left:72px;right:72px;top:180px">
      <div class="tag">Cupos limitados</div>
      <h2 style="margin-top:30px;font-size:84px;font-weight:900;letter-spacing:-2px">Separa tu cupo</h2>
      ${[
        ["Fechas", t.fechas.texto],
        ["Horario", "Lun a vie, 4 h diarias · 80 h"],
        ["Lugar", `${t.lugar} · ${t.direccion}`],
        ["Requisitos", req.join(" · ")],
      ]
        .map(([k, v]) => `<div class="dato"><span class="mono">${k}</span><strong>${v}</strong></div>`)
        .join("")}
    </div>
    <div class="franja" style="justify-content:flex-start;gap:40px">
      <div class="der" style="text-align:left"><small>Escribe <b>“FLUTTER”</b> al WhatsApp</small><strong class="mono">${WA}</strong></div>
    </div>`, `.dato { display:grid; grid-template-columns: 220px 1fr; gap: 16px; padding: 18px 0; border-top: 2px solid rgba(255,255,255,0.1); }
              .dato:first-of-type { margin-top: 30px; }
              .dato span { font-size: 28px; color:#94a3b8; padding-top: 6px; }
              .dato strong { font-size: 32px; font-weight: 800; line-height: 1.3; }`),
];

// ---------- Historia 1080x1920 (zona segura: 250 px arriba, 340 px abajo) ----------
const historia = (t) =>
  doc(1080, 1920, `
  .marca { top: 260px; }
  .foto { left: 0; right: 0; top: 330px; width: 1080px; height: 820px;
          -webkit-mask-image: linear-gradient(0deg, transparent 0%, #000 30%), linear-gradient(180deg, transparent 0%, #000 18%); }
  .bloque { position: absolute; left: 72px; right: 72px; top: 1000px; }
  h1 { margin-top: 30px; font-size: 104px; line-height: 0.95; font-weight: 900; letter-spacing: -3px; text-shadow: 0 2px 22px rgba(9,13,22,0.9); }
  .sub { margin-top: 28px; font-size: 38px; font-weight: 700; color: #cbd5e1; line-height: 1.3; }
  .cta { margin-top: 40px; padding: 26px 32px; background: #0f1a14; border-left: 6px solid #10b981; }
  .cta small { display:block; font-size: 32px; font-weight: 900; }
  .cta small b { color: #facc15; }
  .cta strong { display:block; font-size: 60px; color: #facc15; margin-top: 6px; }`,
  `<div class="foto"></div>${MARCA}
  <div class="bloque">
    <div class="tag">Inicio: 4 de enero · ${t.lugar}</div>
    <h1>Tu primera app móvil en <em>4 semanas</em></h1>
    <p class="sub">Flutter + agentes de IA · 80 horas · Presencial</p>
    <div class="cta"><small>Escribe <b>“FLUTTER”</b> al WhatsApp</small><strong class="mono">${WA}</strong></div>
  </div>`);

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
  const { t, req } = await cargar();
  fs.mkdirSync(OUT, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "campana-"));
  try {
    capturar(aOferta(t), 1080, 1080, path.join(OUT, "a-oferta.png"), tmp, "a");
    capturar(bDolor(t), 1080, 1080, path.join(OUT, "b-dolor.png"), tmp, "b");
    capturar(cResultado(t), 1080, 1080, path.join(OUT, "c-resultado.png"), tmp, "c");
    carrusel(t, req).forEach((html, i) =>
      capturar(html, 1080, 1080, path.join(OUT, `carrusel-${i + 1}.png`), tmp, `car${i}`)
    );
    capturar(historia(t), 1080, 1920, path.join(OUT, "historia.png"), tmp, "hist");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
})();
