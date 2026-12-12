// Lista plana de servicios (sin imports): la usan servicios.js (con iconos) y seo.js / prerender.
// Cada servicio tiene su página /servicios/<slug>. Solo hechos que ya aparecen en el sitio.
export const serviciosLista = [
  {
    id: "web",
    slug: "aplicaciones-web",
    titulo: "Aplicaciones web a la medida",
    tituloSeo: "Desarrollo de aplicaciones web a la medida en Villavicencio",
    descripcion:
      "Sistemas internos, portales de clientes y paneles administrativos hechos para la forma en que trabaja tu empresa.",
    resumen:
      "CodeJar desarrolla aplicaciones web a la medida para empresas de Villavicencio y del resto de Colombia: sistemas internos, portales de clientes y paneles administrativos construidos con JavaScript, Node.js, React y bases de datos SQL. En lugar de adaptar tu operación a un software genérico, el sistema se diseña según la forma en que ya trabaja tu equipo, y se entrega por etapas, con avances funcionando cada una o dos semanas.",
    ejemplos: ["Inventario y facturación", "Portal de clientes", "Panel de reportes"],
    paraQuien: [
      "Empresas que manejan su operación en hojas de cálculo y necesitan un sistema propio",
      "Negocios que quieren dar a sus clientes un portal para consultar pedidos, pagos o documentos",
      "Gerentes que necesitan un panel con los indicadores del negocio en tiempo real",
    ],
    tecnologias: ["JavaScript", "Node.js", "Express", "React", "PHP (Laravel)", "SQL", "AWS / Google Cloud"],
    faq: [
      {
        pregunta: "¿Qué tipo de aplicaciones web desarrollan?",
        respuesta:
          "Sistemas internos (inventario, facturación, gestión de pedidos), portales de clientes y paneles administrativos o de reportes, hechos a la medida de cada empresa.",
      },
      {
        pregunta: "¿Con qué tecnologías trabajan?",
        respuesta:
          "Principalmente JavaScript con Node.js, Express y React, además de PHP con Laravel y bases de datos SQL. El despliegue se hace en AWS o Google Cloud.",
      },
      {
        pregunta: "¿Cuánto cuesta una aplicación web a la medida?",
        respuesta:
          "Depende del alcance. Después del diagnóstico recibes una propuesta por escrito con un precio cerrado, para que sepas desde el inicio cuánto vas a invertir.",
      },
      {
        pregunta: "¿Atienden empresas fuera de Villavicencio?",
        respuesta:
          "Sí. Atendemos de forma presencial en Villavicencio y de forma remota en toda Colombia.",
      },
    ],
  },
  {
    id: "movil",
    slug: "apps-moviles",
    titulo: "Apps móviles",
    tituloSeo: "Desarrollo de apps móviles con Flutter en Villavicencio",
    descripcion: "Apps para Android e iOS con Flutter, conectadas a tu sistema.",
    resumen:
      "CodeJar desarrolla apps móviles para Android e iOS con Flutter desde Villavicencio, para empresas de toda Colombia. Con un solo código se publican las dos plataformas, y la app se conecta al sistema que ya usa tu empresa o a un backend en Firebase o Google Cloud. Sirve para equipos en campo, pedidos y domicilios, o apps para tus clientes.",
    ejemplos: ["App para vendedores en campo", "Pedidos y domicilios", "App para clientes"],
    paraQuien: [
      "Empresas con vendedores o técnicos en campo que hoy reportan por WhatsApp o en papel",
      "Negocios que quieren recibir pedidos o domicilios con su propia app",
      "Emprendedores que necesitan validar un MVP móvil antes de invertir en grande",
    ],
    tecnologias: ["Flutter", "Dart", "Firebase", "Google Cloud", "Node.js", "APIs REST"],
    faq: [
      {
        pregunta: "¿La app funciona en Android y en iPhone?",
        respuesta:
          "Sí. Usamos Flutter, que permite publicar la misma app en Android e iOS a partir de un solo código.",
      },
      {
        pregunta: "¿La app se puede conectar con mi sistema actual?",
        respuesta:
          "Sí. La app se conecta con el software que ya usa tu empresa mediante APIs, o con un backend nuevo en Firebase o Google Cloud.",
      },
      {
        pregunta: "¿Cuánto cuesta desarrollar una app móvil?",
        respuesta:
          "Depende del alcance. Después del diagnóstico recibes una propuesta por escrito con un precio cerrado.",
      },
    ],
  },
  {
    id: "ia",
    slug: "automatizacion-ia",
    titulo: "Automatización y agentes de IA",
    tituloSeo: "Automatización con inteligencia artificial para empresas en Villavicencio",
    descripcion:
      "Automatizamos procesos repetitivos y armamos asistentes que trabajan sobre los documentos y datos de la empresa.",
    resumen:
      "CodeJar automatiza procesos repetitivos con inteligencia artificial para empresas de Villavicencio y de toda Colombia. Construimos asistentes y agentes de IA que trabajan sobre los documentos y datos de tu empresa: clasifican documentos, responden preguntas frecuentes de clientes y generan reportes automáticos, integrados con las herramientas que ya usa tu equipo.",
    ejemplos: ["Clasificación de documentos", "Asistente para atención al cliente", "Reportes automáticos"],
    paraQuien: [
      "Equipos que pierden horas copiando datos entre documentos, correos y hojas de cálculo",
      "Empresas que responden las mismas preguntas de clientes todos los días",
      "Áreas que arman reportes manuales cada semana o cada mes",
    ],
    tecnologias: ["Modelos de lenguaje (LLM)", "Agentes de IA", "Python", "Node.js", "APIs", "WhatsApp"],
    faq: [
      {
        pregunta: "¿Qué procesos se pueden automatizar con IA?",
        respuesta:
          "Tareas repetitivas basadas en documentos y datos: clasificar documentos, responder preguntas frecuentes de clientes y generar reportes automáticos, entre otras.",
      },
      {
        pregunta: "¿La IA trabaja con los documentos de mi empresa?",
        respuesta:
          "Sí. Los asistentes se arman sobre los documentos y datos de la empresa, para que respondan con tu información y no con datos genéricos.",
      },
      {
        pregunta: "¿Se puede conectar con WhatsApp?",
        respuesta:
          "Sí. Hacemos integraciones con WhatsApp y con el software que ya usa tu empresa.",
      },
    ],
  },
  {
    id: "integraciones",
    slug: "integraciones-apis",
    titulo: "Integraciones y APIs",
    tituloSeo: "Integraciones de software y APIs en Villavicencio",
    descripcion:
      "Conectamos el software que ya usas: facturación electrónica, pasarelas de pago, ERP y WhatsApp.",
    resumen:
      "CodeJar conecta el software que ya usa tu empresa para que los datos fluyan sin copiarlos a mano: facturación electrónica DIAN, pasarelas de pago, sistemas ERP y WhatsApp. Desarrollamos APIs e integraciones con Node.js para empresas de Villavicencio y del resto de Colombia.",
    ejemplos: ["Facturación electrónica DIAN", "Pasarelas de pago", "Sincronización con ERP"],
    paraQuien: [
      "Empresas que digitan la misma información en varios sistemas",
      "Tiendas que necesitan cobrar en línea con una pasarela de pago",
      "Negocios que deben emitir facturación electrónica desde su propio sistema",
    ],
    tecnologias: ["Node.js", "Express", "APIs REST", "Webhooks", "SQL", "AWS / Google Cloud"],
    faq: [
      {
        pregunta: "¿Qué integraciones hacen?",
        respuesta:
          "Facturación electrónica DIAN, pasarelas de pago, sincronización con ERP y WhatsApp, entre otras.",
      },
      {
        pregunta: "¿Pueden conectar el software con las herramientas que ya uso?",
        respuesta:
          "Sí. Ese es el objetivo de una integración: que tus sistemas actuales compartan datos sin que tengas que cambiarlos.",
      },
      {
        pregunta: "¿Cuánto cuesta una integración?",
        respuesta:
          "Depende del alcance. Después del diagnóstico recibes una propuesta por escrito con un precio cerrado.",
      },
    ],
  },
  {
    id: "nube",
    slug: "nube-aws-google-cloud",
    titulo: "Nube e infraestructura",
    tituloSeo: "Migración a la nube AWS y Google Cloud en Villavicencio",
    descripcion:
      "Despliegue y migración a AWS o Google Cloud, con respaldos, monitoreo y control de costos.",
    resumen:
      "CodeJar despliega y migra sistemas a la nube en AWS y Google Cloud para empresas de Villavicencio y de toda Colombia. Configuramos respaldos, monitoreo y control de costos, para que tu software esté disponible y sepas cuánto pagas cada mes.",
    ejemplos: ["Migración a la nube", "Respaldos y monitoreo", "Control de costos"],
    paraQuien: [
      "Empresas con servidores locales que quieren pasar a la nube",
      "Equipos que no tienen respaldos automáticos de su información",
      "Negocios cuya factura de nube crece sin control",
    ],
    tecnologias: ["AWS", "Google Cloud", "Linux", "CI/CD con GitHub Actions"],
    faq: [
      {
        pregunta: "¿Trabajan con AWS o con Google Cloud?",
        respuesta: "Con los dos. Hacemos despliegues y migraciones a AWS o Google Cloud.",
      },
      {
        pregunta: "¿Qué incluye una migración a la nube?",
        respuesta:
          "El despliegue del sistema, la configuración de respaldos y monitoreo, y el control de costos.",
      },
      {
        pregunta: "¿Atienden de forma remota?",
        respuesta:
          "Sí. Atendemos de forma presencial en Villavicencio y de forma remota en toda Colombia.",
      },
    ],
  },
  {
    id: "soporte",
    slug: "mantenimiento-software",
    titulo: "Mantenimiento y rescate de proyectos",
    tituloSeo: "Mantenimiento y rescate de software en Villavicencio",
    descripcion:
      "Tomamos un sistema existente, lo documentamos, corregimos las fallas y seguimos evolucionándolo.",
    resumen:
      "CodeJar toma sistemas que ya existen y dejaron de tener quién los mantenga: los documenta, corrige las fallas y los sigue evolucionando con nuevas funciones. Atendemos empresas de Villavicencio y de toda Colombia, con más de 10 años de experiencia en proyectos en producción.",
    ejemplos: ["Documentación del sistema", "Corrección de fallas", "Nuevas funciones"],
    paraQuien: [
      "Empresas cuyo desarrollador o proveedor original ya no está",
      "Sistemas con fallas recurrentes que nadie sabe corregir",
      "Software que funciona pero necesita nuevas funciones",
    ],
    tecnologias: ["JavaScript", "Node.js", "PHP (Laravel)", "React", "SQL", "Linux"],
    faq: [
      {
        pregunta: "¿Pueden continuar un sistema que ya existe?",
        respuesta:
          "Sí. Tomamos un sistema existente, lo documentamos, corregimos las fallas y seguimos evolucionándolo con nuevas funciones.",
      },
      {
        pregunta: "¿Qué pasa si el sistema no tiene documentación?",
        respuesta:
          "Lo primero que hacemos es documentarlo, para que el sistema deje de depender de una sola persona.",
      },
      {
        pregunta: "¿Con quién voy a hablar durante el proyecto?",
        respuesta:
          "Directamente con David Murillo, quien escribe el código, sin intermediarios.",
      },
    ],
  },
];
