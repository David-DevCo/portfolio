// Datos de SEO compartidos entre React (useSeo) y el script de prerender (Node).
// Sin imports: scripts/seo/prerender.js lo carga con un data-URL.
export const SITIO = "https://codejar.me";
export const OG_IMAGEN = "/img/og/codejar.png";

export const seoInicio = {
  titulo: "CodeJar · Cursos de programación y desarrollo de software en Villavicencio",
  descripcion:
    "Talleres de 4 semanas (Web Full Stack y Apps Móviles MVP con Flutter) y desarrollo de software a la medida en Villavicencio, Meta.",
  ruta: "/",
};

export const seoCursos = {
  titulo: "Cursos de programación en Villavicencio · Talleres de 4 semanas | CodeJar",
  descripcion:
    "Construye y opera como una One Person Company: talleres de 4 semanas en Villavicencio de Web Full Stack y Apps Móviles MVP. Mañana o noche.",
  ruta: "/cursos",
};

export const seoServicios = {
  titulo: "Desarrollo de software a la medida en Villavicencio | CodeJar",
  descripcion:
    "Aplicaciones web, apps móviles, automatización con IA e integraciones a la medida para empresas en Villavicencio, Meta, con más de 10 años de experiencia.",
  ruta: "/servicios",
};

const recortar = (texto, max) => {
  if (texto.length <= max) return texto;
  const corte = texto.slice(0, max - 1);
  const espacio = corte.lastIndexOf(" ");
  return corte.slice(0, espacio > 0 ? espacio : corte.length).replace(/[\s.,;:]+$/, "") + "…";
};

export const seoCurso = (t) => {
  const prefijo = t.fechas
    ? `${t.fechas.texto}${t.lugar ? " · " + t.lugar : ""}. `
    : "";
  return {
    titulo: `${t.titulo} en Villavicencio | CodeJar`,
    descripcion: recortar(prefijo + t.enfoque, 155),
    ruta: `/cursos/${t.id}`,
  };
};

export const seoBrochure = (t) => ({
  titulo: `Brochure · ${t.titulo} | CodeJar`,
  descripcion: recortar(t.enfoque, 155),
  ruta: `/cursos/${t.id}/brochure`,
  noindex: true,
});

export const jsonLdCurso = (t, requisitos) => {
  const curso = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: t.titulo,
    description: t.enfoque,
    url: `${SITIO}/cursos/${t.id}`,
    inLanguage: "es",
    provider: { "@type": "Organization", name: "CodeJar", url: SITIO },
    coursePrerequisites: (requisitos || []).join(". "),
  };
  if (t.fechas) {
    const horas = t.intensidad && /(\d+)/.exec(t.intensidad);
    const instancia = {
      "@type": "CourseInstance",
      courseMode: "onsite",
      startDate: t.fechas.inicio,
      endDate: t.fechas.fin,
    };
    if (horas) instancia.courseWorkload = `PT${horas[1]}H`;
    if (t.lugar) {
      instancia.location = {
        "@type": "Place",
        name: t.lugar,
        address: {
          "@type": "PostalAddress",
          streetAddress: (t.direccion || "").split(",")[0].trim(),
          addressLocality: "Villavicencio",
          addressRegion: "Meta",
          addressCountry: "CO",
        },
      };
    }
    instancia.instructor = { "@type": "Person", name: "David Murillo" };
    curso.hasCourseInstance = instancia;
  }
  return curso;
};
