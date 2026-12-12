// Ángulos de miedo (campaña talleres + empresas): datos y enlaces wa.me con código de atribución.
const WA_NUM = "573232805247";

const E_WEB = "TALLER 01 · WEB FULL STACK";
const E_APP = "TALLER 02 · APPS MVP";
const E_EMP = "EMPRESAS · AUTOMATIZACIÓN CON IA";
const M_TALLER = "MAÑANA 8–12 | NOCHE 6–10 | IDEGO · VILLAVICENCIO";
const M_EMP = "DIAGNÓSTICO GRATIS | PRECIO CERRADO | VILLAVICENCIO O VIRTUAL";

const web = (id, archivo, titular, subtexto, wa, tam = {}) =>
  ({ id, grupo: "talleres/web-fullstack", taller: "Web Full Stack", archivo, eyebrow: E_WEB, titular, subtexto, meta: M_TALLER, wa, tam });
const app = (id, archivo, titular, subtexto, wa, tam = {}) =>
  ({ id, grupo: "talleres/flutter-mvp", taller: "Apps Flutter MVP", archivo, eyebrow: E_APP, titular, subtexto, meta: M_TALLER, wa, tam });
const emp = (id, archivo, titular, subtexto, wa, tam = {}) =>
  ({ id, grupo: "empresas", taller: null, archivo, eyebrow: E_EMP, titular, subtexto, meta: M_EMP, wa, tam });

// tam: tamaño de titular por formato (px) cuando el predeterminado no cabe ({ facebook, tiktok }).
const ANGULOS = [
  web("m1", "m1-obsolescencia", "¿QUIÉN GARANTIZA QUE SEGUIRÁ <em>VIGENTE</em>?", "4 semanas de bases que no caducan + IA como multiplicador", "WEB-M1"),
  web("m2", "m2-ia-dirige", "LA IA ESCRIBE CÓDIGO. ¿QUIÉN LA <em>DIRIGE</em>?", "Bases sólidas para dirigir la IA sin perder el control", "WEB-M2"),
  web("m3", "m3-tutoriales", "¿CUÁNTOS <em>TUTORIALES</em> SIN TERMINAR?", "Un sistema web propio, desplegado en 4 semanas", "WEB-M3", { tiktok: 136 }),
  web("m7", "m7-prueba-tecnica", "LA MAYORÍA NO PASA LA <em>PRUEBA</em> TÉCNICA", "Ciclo completo: frontend, backend, datos, Linux, Git y AWS/GCP", "WEB-M7"),
  web("m8", "m8-criterio", "MENOS PLUGINS. MÁS <em>CRITERIO</em>.", "HTTP, request/response y async/await antes de pedirle código a la IA", "WEB-M8"),
  app("m5", "m5-idea-dormida", "TU APP LLEVA UN AÑO EN <em>NOTAS</em>", "Un MVP instalado en tu teléfono en 4 semanas", "APP-M5"),
  app("m6", "m6-socio", "¿ESPERANDO UN <em>SOCIO</em> PROGRAMADOR?", "La construyes tú, con Firebase y sin backend propio", "APP-M6", { facebook: 116, tiktok: 108 }),
  emp("por-que", "por-que-competencia", "¿Y SI TU COMPETENCIA <em>AUTOMATIZA</em> PRIMERO?", "Diagnóstico gratis: qué proceso conviene automatizar", "EMP-PORQUE", { facebook: 124, tiktok: 130 }),
  emp("cuanto-pierdes", "cuanto-pierdes-horas", "¿CUÁNTAS <em>HORAS</em> SE VAN EN EXCEL?", "Lo medimos en el diagnóstico gratis", "EMP-HORAS"),
  emp("como", "como-empezar", "IA EN TU EMPRESA: ¿POR <em>DÓNDE</em> EMPEZAR?", "4 pasos: diagnóstico, propuesta, entregas y soporte", "EMP-COMO"),
  emp("cuanto-cuesta", "cuanto-cuesta", "¿CUÁNTO CUESTA <em>AUTOMATIZAR</em>?", "Precio cerrado por escrito tras el diagnóstico", "EMP-COSTO", { facebook: 112, tiktok: 114 }),
  emp("error", "error-celda", "UNA CELDA MAL COPIADA = UN <em>PEDIDO</em> PERDIDO", "Sistema a la medida con validaciones e integración con DIAN, pagos y WhatsApp", "EMP-ERROR", { tiktok: 120 }),
];

const waLink = (a) => {
  const texto = a.taller
    ? `Hola David, vi la publicidad de CodeJar (${a.wa}). Me interesa el taller de ${a.taller}. ¿Me das más info del grupo piloto?`
    : `Hola David, vi la publicidad de CodeJar (${a.wa}). Quiero agendar un diagnóstico para mi empresa.`;
  return `https://wa.me/${WA_NUM}?text=${encodeURIComponent(texto)}`;
};

module.exports = { ANGULOS, waLink, WA_NUM };
