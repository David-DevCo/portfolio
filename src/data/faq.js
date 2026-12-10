// Preguntas frecuentes (sin imports: scripts/seo/prerender.js lo carga con un data-URL).
// Solo hechos que ya aparecen en el sitio.

export const faqCursos = [
  {
    pregunta: "¿Cuánto dura cada taller y en qué horarios?",
    respuesta:
      "Cada taller dura 4 semanas y 80 horas, de lunes a viernes con 4 horas diarias. Hay jornada de mañana (8:00 a. m. a 12:00 p. m.) y jornada de noche (6:00 p. m. a 10:00 p. m.), sujetas a cupo y a la conformación del grupo.",
  },
  {
    pregunta: "¿Dónde son las clases?",
    respuesta:
      "Son presenciales en el Instituto IDEGO, en la Cl. 16 #40A-40, Villavicencio, Meta.",
  },
  {
    pregunta: "¿Qué necesito para inscribirme?",
    respuesta:
      "Tener 16 años o más, un portátil propio con mínimo 4 GB de RAM (recomendado 8 GB) y sistema operativo Windows, Linux o macOS.",
  },
  {
    pregunta: "¿Necesito saber programar antes?",
    respuesta:
      "Para el taller Web Full Stack con JavaScript no necesitas experiencia previa: empezamos por la lógica de programación. El taller de Apps Móviles con Flutter y Firebase está pensado para quienes ya tienen bases de programación o hicieron el taller Web.",
  },
  {
    pregunta: "¿Tengo que hacer los dos talleres en orden?",
    respuesta:
      "No. Los talleres son independientes y no necesitas uno para tomar el otro, aunque se conectan: primero la web y después tu MVP móvil.",
  },
  {
    pregunta: "¿Cuánto cuesta y cómo se paga?",
    respuesta:
      "Los primeros grupos son piloto, con cupo reducido y precio de lanzamiento. El valor y la forma de pago te los informamos por WhatsApp al 323 280 52 47.",
  },
  {
    pregunta: "¿Quién dicta los talleres?",
    respuesta:
      "David Murillo, desarrollador de software con más de 10 años de experiencia en proyectos en producción.",
  },
];

const porCurso = {
  "fullstack-js": [
    {
      pregunta: "¿Necesito experiencia previa en programación para el taller Web Full Stack?",
      respuesta:
        "No. Empezamos por la lógica de programación y avanzamos paso a paso hasta tener un sistema web completo funcionando.",
    },
    {
      pregunta: "¿Qué voy a construir durante el taller?",
      respuesta:
        "Un sistema web full stack con JavaScript de punta a punta: API REST propia en Node.js y Express, base de datos SQL e interfaz web conectada, publicado en internet.",
    },
  ],
  "flutter-firebase-mvp": [
    {
      pregunta: "¿Necesito saber programar para el taller de Flutter y Firebase?",
      respuesta:
        "Sí, conviene tener bases de programación o haber hecho antes el taller Web Full Stack, para aprovechar mejor las 4 semanas.",
    },
    {
      pregunta: "¿Qué voy a construir durante el taller?",
      respuesta:
        "Un MVP móvil con Flutter y Firebase, con registro de usuarios, base de datos en tiempo real y carga de archivos, instalado en tu celular.",
    },
  ],
};

export const faqCurso = (t) => {
  const excluidas = ["¿Necesito saber programar", "¿Quién dicta"];
  const generales = faqCursos.filter((f) => !excluidas.some((e) => f.pregunta.startsWith(e)));
  return [...(porCurso[t.id] || []), ...generales];
};

export const faqServicios = [
  {
    pregunta: "¿Cómo es el proceso de trabajo?",
    respuesta:
      "Empezamos con un diagnóstico para entender el problema, en persona en Villavicencio o de forma virtual. Luego te entregamos por escrito una propuesta con el alcance, los tiempos y un precio cerrado. El desarrollo se hace por entregas, con avances funcionando cada una o dos semanas, y al final capacitamos a tu equipo y te acompañamos después del lanzamiento.",
  },
  {
    pregunta: "¿Trabajan solo en Villavicencio?",
    respuesta:
      "Atendemos de forma presencial en Villavicencio y de forma remota en toda Colombia.",
  },
  {
    pregunta: "¿Qué tipos de software desarrollan?",
    respuesta:
      "Aplicaciones web a la medida (sistemas internos, portales de clientes y paneles administrativos), apps móviles para Android e iOS con Flutter, automatización y agentes de IA, integraciones y APIs, y despliegue en la nube con AWS o Google Cloud.",
  },
  {
    pregunta: "¿Pueden conectar el software con las herramientas que ya uso?",
    respuesta:
      "Sí. Hacemos integraciones con facturación electrónica DIAN, pasarelas de pago, ERP y WhatsApp, entre otras.",
  },
  {
    pregunta: "¿Pueden continuar un sistema que ya existe?",
    respuesta:
      "Sí. Tomamos un sistema existente, lo documentamos, corregimos las fallas y seguimos evolucionándolo con nuevas funciones.",
  },
  {
    pregunta: "¿Cuánto cuesta un proyecto?",
    respuesta:
      "Depende del alcance. Después del diagnóstico recibes una propuesta por escrito con un precio cerrado, para que sepas desde el inicio cuánto vas a invertir.",
  },
  {
    pregunta: "¿Con quién voy a hablar durante el proyecto?",
    respuesta:
      "Directamente con David Murillo, quien escribe el código, sin intermediarios. Tiene más de 10 años de experiencia en proyectos en producción.",
  },
];
