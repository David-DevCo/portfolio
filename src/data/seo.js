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
  titulo: "Desarrollo de Software a la Medida e IA en Villavicencio | CodeJar",
  descripcion:
    "Cotiza software a la medida en Villavicencio: apps web y móviles, automatización con IA e integraciones. Más de 10 años de experiencia, precio cerrado.",
  ruta: "/servicios",
};

const recortar = (texto, max) => {
  if (texto.length <= max) return texto;
  const corte = texto.slice(0, max - 1);
  const espacio = corte.lastIndexOf(" ");
  return corte.slice(0, espacio > 0 ? espacio : corte.length).replace(/[\s.,;:]+$/, "") + "…";
};

// Nombres más cortos para que el title no pase de ~65 caracteres
const tituloSeoCurso = {
  "fullstack-js": "Full Stack JavaScript",
  "flutter-firebase-mvp": "Flutter y Firebase",
};

export const seoCurso = (t) => {
  const prefijo = t.fechas
    ? `${t.fechas.texto}${t.lugar ? " · " + t.lugar : ""}. `
    : "";
  return {
    titulo: `Taller ${tituloSeoCurso[t.id] || t.tituloCorto || t.titulo} en Villavicencio (4 semanas) | CodeJar`,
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

const nivelCurso = { "fullstack-js": "Principiante", "flutter-firebase-mvp": "Intermedio" };

const YOUTUBE = "https://www.youtube.com/channel/UCz7eedmxjkdv-FL9H0mFr8Q";
const LINKEDIN = "https://www.linkedin.com/in/david-murillo-7bab9067/";
const GITHUB = "https://github.com/David-DevCo";
const DIRECCION = {
  "@type": "PostalAddress",
  streetAddress: "Cl. 16 #40A-40",
  addressLocality: "Villavicencio",
  addressRegion: "Meta",
  addressCountry: "CO",
};

const organizacion = {
  "@type": "Organization",
  name: "CodeJar",
  url: SITIO,
  sameAs: [LINKEDIN, GITHUB],
};

const david = {
  "@type": "Person",
  name: "David Murillo",
  url: LINKEDIN,
  sameAs: [LINKEDIN, GITHUB],
};

export const jsonLdCurso = (t, requisitos) => {
  const horas = t.intensidad && /(\d+)/.exec(t.intensidad);
  const instancia = {
    "@type": "CourseInstance",
    courseMode: "onsite",
    courseSchedule: {
      "@type": "Schedule",
      repeatFrequency: "Daily",
      byDay: [
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
      ],
      duration: "PT4H",
    },
    location: {
      "@type": "Place",
      name: t.lugar || "Instituto IDEGO",
      address: DIRECCION,
    },
    instructor: david,
  };
  if (horas) instancia.courseWorkload = `PT${horas[1]}H`;
  if (t.fechas) {
    instancia.startDate = t.fechas.inicio;
    instancia.endDate = t.fechas.fin;
  }
  const curso = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: t.titulo,
    description: t.enfoque,
    url: `${SITIO}/cursos/${t.id}`,
    inLanguage: "es",
    teaches: (t.stack || []).join(", "),
    provider: organizacion,
    coursePrerequisites: (requisitos || []).join(". "),
    hasCourseInstance: instancia,
  };
  if (nivelCurso[t.id]) curso.educationalLevel = nivelCurso[t.id];
  return curso;
};

export const jsonLdNegocio = (servicios) => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "CodeJar",
  url: SITIO,
  description:
    "Desarrollo de software a la medida en Villavicencio, Meta: aplicaciones web, apps móviles, automatización con IA, integraciones y talleres de programación.",
  telephone: "+573232805247",
  image: SITIO + OG_IMAGEN,
  logo: SITIO + "/img/logo/logo.svg",
  areaServed: [
    { "@type": "City", name: "Villavicencio" },
    { "@type": "AdministrativeArea", name: "Meta" },
    { "@type": "Country", name: "Colombia" },
  ],
  address: DIRECCION,
  founder: david,
  employee: david,
  sameAs: [LINKEDIN, GITHUB, YOUTUBE],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de desarrollo de software",
    itemListElement: (servicios || []).map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.titulo,
        description: s.descripcion,
        url: `${SITIO}/servicios/${s.slug}`,
      },
    })),
  },
});

export const seoServicio = (s) => {
  const completo = `${s.tituloSeo} | CodeJar`;
  return {
    titulo: completo.length > 65 ? s.tituloSeo : completo,
    descripcion: recortar(s.resumen, 155),
    ruta: `/servicios/${s.slug}`,
  };
};

export const jsonLdServicio = (s) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.tituloSeo,
  serviceType: s.titulo,
  description: s.resumen,
  url: `${SITIO}/servicios/${s.slug}`,
  provider: {
    "@type": "ProfessionalService",
    name: "CodeJar",
    url: SITIO,
    telephone: "+573232805247",
  },
  areaServed: [
    { "@type": "City", name: "Villavicencio" },
    { "@type": "AdministrativeArea", name: "Meta" },
    { "@type": "Country", name: "Colombia" },
  ],
});

export const jsonLdMigas = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([nombre, ruta], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: nombre,
    item: SITIO + ruta,
  })),
});

export const seoBlog = {
  titulo: "Blog de desarrollo de software y programación | CodeJar",
  descripcion:
    "Guías y artículos sobre desarrollo de software a la medida, automatización con IA y cómo aprender programación en Villavicencio y Colombia.",
  ruta: "/blog",
};

export const seoArticulo = (a) => {
  const completo = `${a.titulo} | CodeJar`;
  return {
    titulo: completo.length > 70 ? a.titulo : completo,
    descripcion: recortar(a.descripcion, 155),
    ruta: `/blog/${a.slug}`,
  };
};

export const jsonLdArticulo = (a) => {
  const url = `${SITIO}/blog/${a.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.titulo,
    description: a.descripcion,
    datePublished: a.fecha,
    dateModified: a.fecha,
    inLanguage: "es",
    author: david,
    publisher: {
      "@type": "Organization",
      name: "CodeJar",
      url: SITIO,
      logo: { "@type": "ImageObject", url: SITIO + "/img/logo/logo.svg" },
    },
    image: SITIO + OG_IMAGEN,
    mainEntityOfPage: url,
  };
};

export const jsonLdFaq = (preguntas) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: preguntas.map((f) => ({
    "@type": "Question",
    name: f.pregunta,
    acceptedAnswer: { "@type": "Answer", text: f.respuesta },
  })),
});

// Páginas retiradas -> destino. Fuente para el prerender (HTML de redirección);
// src/router/Routes.js mantiene los mismos <Redirect> para la SPA.
export const redirecciones = {
  "/cursos/flutter-agentes-ia": "/cursos/flutter-firebase-mvp",
  "/cursos/agentes-ia": "/cursos/flutter-firebase-mvp",
  "/cursos/flutter": "/cursos/flutter-firebase-mvp",
  "/cursos/web-js": "/cursos/fullstack-js",
  "/front-end": "/cursos/fullstack-js",
  "/back-end": "/cursos/fullstack-js",
  "/apps": "/cursos/flutter-firebase-mvp",
  "/bases-de-datos": "/cursos",
  "/arquitectura-de-software": "/cursos",
  "/como-crear-proyecto-web": "/cursos",
};
// Cursos retirados sin equivalente directo (activo:false) -> /cursos
export const redirigirRetiradoPorDefecto = "/cursos";
