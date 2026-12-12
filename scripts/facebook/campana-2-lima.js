// Campaña 2 · variante "Geométrico lima": 14 piezas (Facebook 4:5 y TikTok 9:16).
// Uso: npm run campana-2-lima   (CHROME_PATH para cambiar el binario de Chrome)
// Plantilla: scripts/plantillas/pieza.html (+ lima.css). Vista previa HTML en scripts/plantillas/preview/ (gitignored).
// Salida: public/img/anuncios/<grupo>/{meta,tiktok}/ (mapa tema->grupo/ángulo en campana-2-temas.js)
//   <angulo>-lima.png (geométrico), a-resumen-bento.png (bento), excel-split.png (split)
// TikTok: nada de texto/CTA en 140 px arriba, 420 px abajo ni 160 px a la derecha (solo bloques decorativos).
const { WA, DESTINO, salida, svg, cargar, temas, si, fi } = require("./campana-2-temas");
const { cargarPlantilla, pieza: piezaLima, capturar } = require("../anuncios/comun");

const CTA = `Escribe al ${WA}`;
const META_CURSO = (j) => `${j.map((x) => x.corto).join(" | ")} | IDEGO · VILLAVICENCIO`.toUpperCase();
const META_SERV = "10+ AÑOS EN PRODUCCIÓN | VILLAVICENCIO O VIRTUAL";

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

const pieza = (plantilla, p) =>
  piezaLima(plantilla, { ...p, cta: CTA, tablero: p.layout === "split" ? tablero() : "", tam: p.fs });

(async () => {
  const datos = await cargar();
  const T = temas(datos);
  const plantilla = cargarPlantilla();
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
        id, nombre: `${id}-${f}`, layout: "geo", estilo: "lima", formato: f, eyebrow: EYEBROW[id], titular: T[id].h1, fs: id === "opc" ? 128 : 0,
        meta: id === "servicios" ? META_SERV : META_CURSO(datos.jornadas),
      });
    }
    const cursos = [
      ["fullstack-js", "Web Full Stack", svg(si.SiJavascript, "#facc15", 54)],
      ["flutter-firebase-mvp", "Apps MVP Flutter", svg(si.SiFlutter, "#47c5fb", 54)],
    ];
    for (const [id, curso, icono] of cursos) {
      piezas.push({
        id, nombre: `bento-${id}-${f}`, layout: "bento", estilo: "bento", formato: f, eyebrow: EYEBROW[id], titular: T[id].h1,
        meta: "", jornadas: datos.jornadas, curso, icono,
      });
    }
    piezas.push({
      id: "servicios", nombre: `split-servicios-${f}`, layout: "split", estilo: "split", formato: f, eyebrow: EYEBROW.servicios,
      titular: "¿Sigues operando en <em>Excel</em>?", meta: META_SERV, vertical: f === "tiktok",
    });
  }
  for (const p of piezas) {
    const { html, w, h } = pieza(plantilla, p);
    const d = DESTINO[p.id];
    const archivo = p.estilo === "bento" ? "a-resumen-bento.png" : `${d.base}-${p.estilo}.png`;
    capturar(html, w, h, salida(d.grupo, p.formato, archivo), p.nombre);
  }
})();
