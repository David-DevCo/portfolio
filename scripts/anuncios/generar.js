// Piezas lima por ángulo de miedo: 12 ángulos x {meta 1080x1350, tiktok 1080x1920} = 24 PNG.
// Uso: npm run anuncios [-- --links]   (CHROME_PATH para cambiar el binario de Chrome)
//   --links: imprime la tabla markdown código | archivo | wa.me (no renderiza).
// Salida: public/img/anuncios/<grupo>/{meta,tiktok}/<archivo>-lima.png. Vista previa en scripts/plantillas/preview/.
// TikTok: nada de texto en 140 px arriba, 420 px abajo ni 160 px a la derecha.
const { WA, salida } = require("../facebook/campana-2-temas");
const { ANGULOS, waLink } = require("./angulos");

if (process.argv.includes("--links")) {
  console.log("| Código | Archivo | Enlace wa.me |\n|---|---|---|");
  for (const a of ANGULOS) console.log(`| ${a.wa} | ${a.grupo}/${a.archivo}-lima.png | ${waLink(a)} |`);
  process.exit(0);
}

const { cargarPlantilla, pieza, capturar } = require("./comun");

const plantilla = cargarPlantilla();
for (const a of ANGULOS) {
  for (const [formato, dir] of [["facebook", "meta"], ["tiktok", "tiktok"]]) {
    const { html, w, h } = pieza(plantilla, {
      layout: "geo", formato, eyebrow: a.eyebrow, titular: a.titular, subtexto: a.subtexto, meta: a.meta,
      cta: `Escribe al ${WA}`, tam: a.tam[formato],
    });
    capturar(html, w, h, salida(a.grupo, formato, `${a.archivo}-lima.png`), `${a.archivo}-${dir}`);
  }
}
