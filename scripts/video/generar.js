// Video corto vertical (1080x1920, ~30 s) del taller 01 para Reels / TikTok / estados.
// Uso: npm run video   (CHROME_PATH y FFMPEG_PATH para cambiar binarios)
// Salida: public/videos/flutter-agentes-ia.mp4
// Cada escena es HTML -> PNG (Chrome headless); ffmpeg agrega zoom lento y fundidos.
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const si = require("react-icons/si");
const fi = require("react-icons/fi");
const { generar: generarMusica } = require("./musica");

const ROOT = path.resolve(__dirname, "..", "..");
const OUT = path.join(ROOT, "public", "videos");
const CHROME = process.env.CHROME_PATH || "/usr/bin/google-chrome";
const FFMPEG = process.env.FFMPEG_PATH || "ffmpeg";
const FOTO = "file://" + path.join(ROOT, "public", "img", "about", "me_2026.jpeg");
const W = 1080;
const H = 1920;
// Segundos por escena: más tiempo en gancho (01), agentes (03), datos (08) y requisitos (09)
const DURS = [5, 3.5, 5, 3.5, 4.2, 3.5, 3.5, 5.2, 5.2];
const FADE = 0.5; // fundido a negro: nunca se superponen textos de dos escenas
const FPS = 30;

const svg = (Icon, color, size) => renderToStaticMarkup(React.createElement(Icon, { size, color }));

async function cargarTaller(id) {
  const src = fs.readFileSync(path.join(ROOT, "src", "data", "talleres.js"), "utf8");
  const { talleres, requisitosMinimos } = await import("data:text/javascript," + encodeURIComponent(src));
  const t = talleres.find((x) => x.id === id);
  t.requisitosMinimos = requisitosMinimos;
  return t;
}

const BASE_CSS = `
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #090d16; }
body { font-family: "Nunito", sans-serif; color: #f8fafc; position: relative; padding: 150px 90px; }
.mono { font-family: "JetBrains Mono", monospace; }
.marca { position: absolute; left: 90px; top: 90px; font-size: 38px; font-weight: 700; }
.marca b { color: #10b981; }
.paso { position: absolute; right: 170px; top: 96px; font-size: 32px; color: #64748b; }
.pie { position: absolute; left: 90px; right: 200px; bottom: 430px; font-size: 32px; color: #64748b;
       border-top: 2px solid rgba(255,255,255,0.1); padding-top: 26px; }
h1 { font-size: 100px; line-height: 1; font-weight: 900; letter-spacing: -2px; }
h2 { font-size: 84px; line-height: 1.02; font-weight: 900; letter-spacing: -1.5px; }
em { font-style: normal; color: #10b981; }
.tag { display: inline-block; background: #facc15; color: #1a1503; font-weight: 900; font-size: 34px;
       padding: 12px 22px; text-transform: uppercase; }
.lead { font-size: 44px; color: #94a3b8; font-weight: 600; line-height: 1.35; }
.centro { position: absolute; left: 90px; right: 170px; top: 44%; transform: translateY(-50%); }
`;

const pagina = (n, total, cuerpo, extraCss = "") => `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;800;900&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
<style>${BASE_CSS}${extraCss}</style></head><body>
<div class="marca mono"><b>&lt;</b>CodeJar<b>/&gt;</b></div>
<div class="paso mono">${String(n).padStart(2, "0")} / ${String(total).padStart(2, "0")}</div>
${cuerpo}
<div class="pie mono">codejar.me · Taller 01</div>
</body></html>`;

function escenas(t, req) {
  const fecha = t.fechas ? t.fechas.texto : "";
  const lista = [];

  // 1. Gancho
  lista.push([`
    <div class="centro">
      <div class="tag" style="font-size:30px">Inicio: 4 al 29 de enero de 2027</div>
      <h1 style="margin-top:50px">Tu primera app móvil en <em>4 semanas</em></h1>
      <p class="lead" style="margin-top:44px; font-size:50px; color:#cbd5e1">No solo le pidas código a la IA: <b style="color:#f8fafc">crea tu app y entiende cómo funciona por dentro.</b></p>
    </div>`]);

  // 2. Flutter
  lista.push([`
    <div class="centro">
      <div style="display:flex; gap:30px; margin-bottom:60px">
        <div class="ic">${svg(si.SiFlutter, "#47c5fb", 120)}</div>
        <div class="ic">${svg(si.SiDart, "#2cb7f6", 120)}</div>
      </div>
      <h2>En <em>4 semanas</em> construyes una app real con Flutter</h2>
      <p class="lead" style="margin-top:40px">Android e iOS con un solo código, desde la primera sesión.</p>
    </div>`, `.ic { width: 200px; height: 200px; border: 2px solid rgba(255,255,255,0.12); border-radius: 12px;
             display:flex; align-items:center; justify-content:center; background:#111827; }`]);

  // 3. Agentes
  const roles = [
    ["Orquestador", "decide y revisa"],
    ["Lector", "explora el código"],
    ["Implementador", "escribe los cambios"],
  ];
  lista.push([`
    <div class="centro">
      <h2>Trabajas con un equipo de <em>3 agentes de IA</em></h2>
      <div style="margin-top:70px">
        ${roles
          .map(
            ([r, d], i) => `<div class="rol"><span class="mono n">0${i + 1}</span><div><strong>${r}</strong><span>${d}</span></div></div>`
          )
          .join("")}
      </div>
      <p class="lead" style="margin-top:50px">Desde Visual Studio Code, sin perder el control del código.</p>
    </div>`, `.rol { display:flex; gap:34px; align-items:center; padding:30px 0; border-top:2px solid rgba(255,255,255,0.1); }
             .rol:last-child { border-bottom:2px solid rgba(255,255,255,0.1); }
             .rol .n { font-size:36px; color:#10b981; }
             .rol strong { display:block; font-size:58px; font-weight:900; }
             .rol span { font-size:38px; color:#94a3b8; }`]);

  // 4. Internet
  const nodo = (icono, color, titulo) =>
    `<div class="nodo">${svg(icono, color, 90)}<span class="mono">${titulo}</span></div>`;
  lista.push([`
    <div class="centro">
      <h2>Entiendes qué pasa entre tu app e <em>internet</em></h2>
      <div class="flujo">
        ${nodo(fi.FiSmartphone, "#f8fafc", "Tu app")}
        <div class="flecha mono">HTTP · JSON</div>
        ${nodo(fi.FiServer, "#f8fafc", "API")}
        <div class="flecha mono">datos</div>
        ${nodo(fi.FiCloud, "#10b981", "Nube")}
      </div>
    </div>`, `.flujo { margin-top:80px; display:flex; flex-direction:column; align-items:flex-start; gap:18px; }
             .nodo { display:flex; align-items:center; gap:36px; padding:26px 36px; border:2px solid rgba(255,255,255,0.14);
                     border-radius:12px; background:#111827; width:100%; }
             .nodo span { font-size:46px; font-weight:700; }
             .flecha { font-size:34px; color:#10b981; padding-left:70px; }
             .flecha::before { content:"↓  "; }`]);

  // 5. Temario
  lista.push([`
    <div class="centro">
      <p class="mono" style="font-size:34px; color:#10b981; margin-bottom:30px">TEMARIO</p>
      ${t.semanas
        .map(
          (s, i) => `<div class="sem"><span class="mono">Semana ${i + 1}</span><strong>${s.titulo}</strong></div>`
        )
        .join("")}
    </div>`, `.sem { padding:30px 0; border-top:2px solid rgba(255,255,255,0.1); }
             .sem:last-child { border-bottom:2px solid rgba(255,255,255,0.1); }
             .sem span { display:block; font-size:36px; color:#10b981; margin-bottom:8px; }
             .sem strong { font-size:54px; font-weight:800; line-height:1.15; }`]);

  // 6. Resultado
  lista.push([`
    <div class="centro">
      <div style="margin-bottom:60px">${svg(fi.FiSmartphone, "#10b981", 200)}</div>
      <h1>Terminas con <em>tu app</em> instalada en tu celular</h1>
      <p class="lead" style="margin-top:40px">Y con tu equipo de agentes listo para el siguiente proyecto.</p>
    </div>`]);

  // 7. Quién enseña
  lista.push([`
    <div class="foto"></div>
    <div class="quien">
      <p class="mono" style="font-size:34px; color:#10b981">QUIÉN LO ENSEÑA</p>
      <h2 style="margin-top:20px">David Murillo</h2>
      <p class="lead" style="margin-top:20px">Desarrollador de software con más de 10 años en proyectos en producción.</p>
    </div>`, `.foto { position:absolute; left:0; right:0; top:180px; height:980px;
               background:url("${FOTO}") center 35% / cover no-repeat;
               -webkit-mask-image: linear-gradient(0deg, transparent 0%, #000 35%), linear-gradient(180deg, transparent 0%, #000 12%);
               -webkit-mask-composite: source-in; }
             .quien { position:absolute; left:90px; right:170px; top:1060px; }`]);

  // 8. Llamado a la acción
  const datos = [
    ["Fechas", fecha],
    ["Horario", t.horario || ""],
    ["Intensidad", t.intensidad || "4 semanas"],
    ["Lugar", t.lugar ? `Presencial · ${t.lugar}<br>${t.direccion || ""}` : "Villavicencio"],
  ];
  lista.push([`
    <div class="centro">
      <div class="tag">Cupos limitados</div>
      <h2 style="margin-top:40px">Separa tu cupo</h2>
      <div style="margin-top:50px">
        ${datos.map(([k, v]) => `<div class="dato"><span class="mono">${k}</span><strong>${v}</strong></div>`).join("")}
      </div>
      <div class="wa">
        <span>Escribe <em style="color:#facc15">“FLUTTER”</em> al WhatsApp</span>
        <strong class="mono">323 280 52 47</strong>
      </div>
    </div>`, `.dato { display:grid; grid-template-columns: 230px 1fr; gap:20px; padding:20px 0; border-top:2px solid rgba(255,255,255,0.1); }
             .dato span { font-size:32px; color:#64748b; padding-top:8px; }
             .dato strong { font-size:42px; font-weight:800; line-height:1.25; }
             .wa { margin-top:40px; padding:30px 36px; background:#0f1a14; border-left:6px solid #10b981; }
             .wa span { display:block; font-size:36px; font-weight:900; text-transform:uppercase; }
             .wa strong { display:block; font-size:66px; color:#facc15; margin-top:10px; }`]);

  // 9. Requisitos mínimos (cierre)
  lista.push([`
    <div class="centro">
      <p class="mono" style="font-size:34px; color:#10b981; margin-bottom:30px">REQUISITOS MÍNIMOS</p>
      ${req
        .map((r, i) => `<div class="req"><span class="mono">0${i + 1}</span><strong>${r}</strong></div>`)
        .join("")}
      <p class="lead" style="margin-top:50px">Escribe <b style="color:#facc15">“FLUTTER”</b> al <b class="mono" style="color:#facc15; font-size:60px; display:block; margin:8px 0">323 280 52 47</b>y te paso el programa y cómo separar tu cupo.</p>
    </div>`, `.req { display:flex; gap:34px; align-items:baseline; padding:34px 0; border-top:2px solid rgba(255,255,255,0.1); }
             .req:last-of-type { border-bottom:2px solid rgba(255,255,255,0.1); }
             .req span { font-size:36px; color:#10b981; }
             .req strong { font-size:56px; font-weight:800; line-height:1.15; }`]);

  return lista.map(([cuerpo, css], i) => pagina(i + 1, lista.length, cuerpo, css || ""));
}

(async () => {
  const t = await cargarTaller("flutter-agentes-ia");
  fs.mkdirSync(OUT, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "video-"));
  try {
    const pngs = escenas(t, t.requisitosMinimos).map((html, i) => {
      const file = path.join(tmp, `escena-${i + 1}.html`);
      const png = path.join(tmp, `escena-${i + 1}.png`);
      fs.writeFileSync(file, html);
      execFileSync(CHROME, [
        "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
        "--allow-file-access-from-files",
        `--user-data-dir=${path.join(tmp, "profile")}`,
        `--window-size=${W},${H}`, "--virtual-time-budget=8000",
        `--screenshot=${png}`, "file://" + file,
      ], { stdio: "ignore" });
      return png;
    });

    // Entradas: cada PNG como clip de DUR s con zoom lento (1.00 -> 1.04)
    const args = ["-y"];
    pngs.forEach((p, i) => args.push("-loop", "1", "-t", String(DURS[i]), "-i", p));
    // Música: archivo propio con MUSICA=ruta, o la pista original generada en musica.js
    const total0 = DURS.slice(0, pngs.length).reduce((a, b) => a + b, 0) - FADE * (pngs.length - 1);
    // Momentos de cada cambio de escena (centro del fundido) para el "swoosh"
    const cortes = [];
    let acum = 0;
    for (let i = 0; i < pngs.length - 1; i++) {
      acum += DURS[i] - FADE;
      cortes.push(acum + FADE / 2);
    }
    let musica = process.env.MUSICA;
    if (!musica) {
      musica = path.join(tmp, "musica.wav");
      fs.writeFileSync(musica, generarMusica(total0, cortes));
    }
    args.push("-i", musica);

    const filtros = pngs.map(
      (_, i) =>
        `[${i}:v]scale=${W * 2}:${H * 2},zoompan=z='1+0.04*on/${Math.round(DURS[i] * FPS)}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${Math.round(DURS[i] * FPS)}:s=${W}x${H}:fps=${FPS},setsar=1,format=yuv420p[v${i}]`
    );
    let prev = "v0";
    for (let i = 1; i < pngs.length; i++) {
      const offset = DURS.slice(0, i).reduce((a, b) => a + b, 0) - FADE * i;
      const out = i === pngs.length - 1 ? "vout" : `x${i}`;
      filtros.push(`[${prev}][v${i}]xfade=transition=fadeblack:duration=${FADE}:offset=${offset.toFixed(2)}[${out}]`);
      prev = out;
    }
    const total = total0;
    const out = path.join(OUT, `${t.id}.mp4`);
    args.push(
      "-filter_complex", filtros.join(";"),
      "-map", "[vout]", "-map", `${pngs.length}:a`,
      "-af", `afade=t=out:st=${(total0 - 1.5).toFixed(2)}:d=1.5`,
      "-t", total.toFixed(2),
      "-c:v", "libx264", "-preset", "medium", "-crf", "22", "-pix_fmt", "yuv420p",
      "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart",
      out
    );
    execFileSync(FFMPEG, args, { stdio: ["ignore", "ignore", "inherit"] });

    // Copia de las escenas para revisión
    const prev_dir = process.env.ESCENAS_DIR || path.join(os.tmpdir(), "video-escenas");
    fs.mkdirSync(prev_dir, { recursive: true });
    pngs.forEach((p, i) => fs.copyFileSync(p, path.join(prev_dir, `escena-${i + 1}.png`)));

    console.log(path.relative(ROOT, out), Math.round(fs.statSync(out).size / 1024) + " KB", total.toFixed(1) + " s");
    console.log("Escenas en:", prev_dir);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
})();
