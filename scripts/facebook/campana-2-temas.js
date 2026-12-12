// Temas y textos compartidos de la campaña 2 (piezas oscuras y lima).
const fs = require("fs");
const path = require("path");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const si = require("react-icons/si");
const fi = require("react-icons/fi");

const ROOT = path.resolve(__dirname, "..", "..");
const WA = "323 280 52 47";

const svg = (Icon, color, size) => renderToStaticMarkup(React.createElement(Icon, { size, color }));

async function cargar() {
  const src = fs.readFileSync(path.join(ROOT, "src", "data", "talleres.js"), "utf8");
  const m = await import("data:text/javascript," + encodeURIComponent(src));
  const por = (id) => m.talleresActivos.find((x) => x.id === id);
  const jornadas = m.horariosDisponibles.map((h) => ({
    id: h.id,
    corto: h.id === "manana" ? "Mañana 8–12" : "Noche 6–10",
  }));
  return { web: por("fullstack-js"), flutter: por("flutter-firebase-mvp"), jornadas };
}

const check = svg(fi.FiCheckCircle, "#10b981", 36);
const ico = (Icon, c) => svg(Icon, c, 36);

function temas({ web, flutter }) {
  return {
    opc: {
      h1: "¿No sabes de <em>tecnología</em>?",
      sub: "One Person Company · Bases reales + IA · 4&nbsp;semanas · Villavicencio",
      pts: [
        [check, "Web Full Stack desde cero"],
        [check, "Apps móviles MVP con Flutter"],
        [check, "IA como multiplicador"],
      ],
      franja: "curso",
    },
    "fullstack-js": {
      h1: "No necesitas <em>5&nbsp;años</em> para crear software.",
      sub: `One Person Company · ${web.tituloCorto.replace(" con JavaScript", "")} · 4&nbsp;semanas · Villavicencio`,
      pts: [
        [ico(si.SiJavascript, "#facc15"), "JavaScript de punta a punta"],
        [ico(si.SiNodeDotJs, "#10b981"), "API REST con Node y Express"],
        [check, "Sistema desplegado en internet"],
      ],
      franja: "curso",
    },
    "flutter-firebase-mvp": {
      h1: "De idea a <em>app</em> en tu celular en 4 semanas.",
      sub: "One Person Company · Flutter + Firebase · Cupos piloto",
      pts: [
        [ico(si.SiFlutter, "#47c5fb"), "Flutter y Firebase"],
        [check, "Login, datos y archivos"],
        [check, "Instalada en tu teléfono"],
      ],
      franja: "curso",
    },
    servicios: {
      h1: "¿Tu empresa sigue operando en <em>Excel</em>?",
      sub: "Software a la medida e IA · Diagnóstico gratis",
      pts: [
        [check, "Sistemas a la medida"],
        [check, "Integración con WhatsApp"],
        [check, "Automatización e IA"],
      ],
      franja: "servicios",
    },
  };
}

// Destino en public/img/anuncios/ por tema: carpeta de grupo + código base del ángulo.
// Plataforma: facebook (4:5) -> "meta", tiktok (9:16) -> "tiktok".
const ANUNCIOS = path.join(ROOT, "public", "img", "anuncios");
const DESTINO = {
  opc: { grupo: "talleres/paraguas", base: "m4-no-se-por-donde" },
  "fullstack-js": { grupo: "talleres/web-fullstack", base: "a-aspiracion" },
  "flutter-firebase-mvp": { grupo: "talleres/flutter-mvp", base: "a-idea-app" },
  servicios: { grupo: "empresas", base: "excel" },
};
const PLATAFORMA = { facebook: "meta", tiktok: "tiktok" };
// Ruta absoluta de salida: <anuncios>/<grupo>/<plataforma>/<base>-<estilo>.png (estilo: oscuro, lima, a-resumen-bento...)
const salida = (grupo, formato, archivo) => path.join(ANUNCIOS, grupo, PLATAFORMA[formato] || formato, archivo);

module.exports = { ROOT, WA, ANUNCIOS, DESTINO, PLATAFORMA, salida, svg, cargar, temas, si, fi };
