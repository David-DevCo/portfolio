// Artículos del blog (sin imports: scripts/seo/prerender.js lo carga con un data-URL).
// Solo hechos que ya aparecen en el sitio; sin cifras de precio inventadas.
export const articulos = [
  {
    slug: "cuanto-cuesta-una-aplicacion-a-la-medida-en-colombia",
    titulo: "¿Cuánto cuesta desarrollar una aplicación a la medida en Colombia?",
    descripcion:
      "Qué factores definen el precio de un software a la medida en Colombia, cómo leer una cotización y por qué conviene pedir un precio cerrado antes de empezar.",
    fecha: "2026-12-11",
    resumen:
      "El precio de una aplicación a la medida en Colombia depende sobre todo del alcance: cuántas pantallas y procesos tiene, con qué sistemas se integra y dónde se va a desplegar. La forma más segura de contratar es pedir un diagnóstico y una propuesta por escrito con precio cerrado, entregas cada una o dos semanas y soporte después del lanzamiento.",
    secciones: [
      {
        h2: "El precio depende del alcance, no de la tecnología",
        parrafos: [
          "Dos aplicaciones hechas con la misma tecnología pueden costar muy distinto. Lo que mueve el precio es cuántos procesos resuelve el sistema, cuántos tipos de usuario tiene (por ejemplo administrador, vendedor y cliente) y qué tan complejas son sus reglas de negocio.",
          "Por eso desconfía de un precio dado sin conocer tu proceso. Un presupuesto serio parte de entender qué hace hoy tu equipo y qué debería hacer el sistema.",
        ],
      },
      {
        h2: "Los factores que más suben o bajan el costo",
        parrafos: [
          "Integraciones: conectar el sistema con facturación electrónica DIAN, pasarelas de pago, un ERP o WhatsApp suma trabajo, pero suele ahorrar horas de digitación todos los días.",
          "Plataformas: una aplicación web se usa desde cualquier navegador; si además necesitas una app para Android e iOS, con Flutter se hace con un solo código para las dos.",
          "Infraestructura: el despliegue en AWS o Google Cloud, los respaldos y el monitoreo tienen un costo mensual que conviene conocer desde el inicio.",
          "Sistema existente: continuar un software que ya existe exige primero documentarlo y corregir fallas, lo que cambia el punto de partida.",
        ],
      },
      {
        h2: "Precio cerrado frente a pago por horas",
        parrafos: [
          "Con un precio cerrado sabes desde el principio cuánto vas a invertir, y el riesgo de que el proyecto se alargue lo asume quien desarrolla. Para que funcione, la propuesta debe dejar por escrito el alcance, los tiempos y qué queda por fuera.",
          "Pide también entregas parciales: ver avances funcionando cada una o dos semanas te permite corregir el rumbo antes de que sea costoso.",
        ],
      },
      {
        h2: "Cómo pedir una cotización útil",
        parrafos: [
          "Antes de la reunión, escribe qué problema quieres resolver, quién va a usar el sistema y qué herramientas usas hoy. Con eso un diagnóstico de una reunión basta para darte una propuesta con alcance, tiempos y precio.",
          "En CodeJar hacemos ese diagnóstico en persona en Villavicencio o de forma virtual para cualquier ciudad de Colombia, y respondemos con una propuesta por escrito con precio cerrado.",
        ],
      },
    ],
    enlaces: [
      { texto: "Ver servicios de desarrollo de software", a: "/servicios" },
      { texto: "Aplicaciones web a la medida", a: "/servicios/aplicaciones-web" },
    ],
  },
  {
    slug: "como-aprender-programacion-en-villavicencio",
    titulo: "Cómo aprender programación en Villavicencio: ruta práctica en 2026",
    descripcion:
      "Una ruta práctica para aprender a programar en Villavicencio: por dónde empezar, qué tecnologías aprender primero y cómo pasar de tutoriales a proyectos reales.",
    fecha: "2026-12-11",
    resumen:
      "Para aprender programación en Villavicencio conviene empezar por la lógica con JavaScript, construir pronto un servidor y una base de datos reales, y después llevar una idea a una app móvil con Flutter y Firebase. CodeJar ofrece talleres presenciales de 4 semanas (80 horas) en el Instituto IDEGO, en jornada de mañana o de noche.",
    secciones: [
      {
        h2: "Empieza por la lógica, no por el framework",
        parrafos: [
          "El error más común es saltar directo a una herramienta de moda. Lo que se mantiene en el tiempo son las bases: variables, condiciones, ciclos, colecciones y asincronía. JavaScript es un buen primer lenguaje porque sirve tanto en el navegador como en el servidor con Node.js.",
        ],
      },
      {
        h2: "Construye algo completo lo antes posible",
        parrafos: [
          "Ver un tutorial tras otro da la sensación de avanzar, pero se aprende cuando algo falla y hay que entender por qué. Una ruta práctica es: un servidor HTTP en Node.js, una API con Express, una base de datos SQL y una interfaz web que consuma esa API.",
          "Al terminar ese recorrido entiendes el flujo completo de una aplicación, desde el clic del usuario hasta la base de datos.",
        ],
      },
      {
        h2: "Después, lleva tu idea al celular",
        parrafos: [
          "Con las bases claras, Flutter permite construir una app para Android e iOS con un solo código, y Firebase resuelve la autenticación y los datos sin montar un servidor propio. Es la forma más directa de convertir una idea en un MVP que otras personas puedan probar.",
        ],
      },
      {
        h2: "Usa la IA como apoyo, no como reemplazo",
        parrafos: [
          "Los asistentes de IA aceleran el trabajo, pero solo si sabes revisar lo que proponen. Aprender las bases es lo que te permite dirigir a la IA en lugar de depender de ella.",
        ],
      },
      {
        h2: "Opciones presenciales en Villavicencio",
        parrafos: [
          "CodeJar dicta en Villavicencio dos talleres de 4 semanas y 80 horas: Desarrollo Web Full Stack desde cero con JavaScript, que no exige experiencia previa, y Apps Móviles MVP con Flutter y Firebase, pensado para quienes ya tienen bases. Las clases son presenciales en el Instituto IDEGO (Cl. 16 #40A-40), de lunes a viernes, en jornada de mañana (8:00 a. m. a 12:00 p. m.) o de noche (6:00 p. m. a 10:00 p. m.).",
        ],
      },
    ],
    enlaces: [
      { texto: "Ver cursos de programación en Villavicencio", a: "/cursos" },
      { texto: "Taller Web Full Stack con JavaScript", a: "/cursos/fullstack-js" },
      { texto: "Taller Apps Móviles con Flutter y Firebase", a: "/cursos/flutter-firebase-mvp" },
    ],
  },
  {
    slug: "automatizar-procesos-con-ia-en-una-empresa-pequena",
    titulo: "Automatizar procesos con IA en una empresa pequeña: por dónde empezar",
    descripcion:
      "Cómo identificar qué procesos de una empresa pequeña se pueden automatizar con inteligencia artificial y cómo empezar sin un proyecto grande.",
    fecha: "2026-12-11",
    resumen:
      "Una empresa pequeña puede empezar a automatizar con IA eligiendo un solo proceso repetitivo y basado en documentos, como clasificar facturas, responder preguntas frecuentes o armar un reporte semanal. Se mide cuánto tiempo toma hoy, se automatiza ese paso conectado a las herramientas que ya usa el equipo y luego se amplía.",
    secciones: [
      {
        h2: "Qué procesos sirven para empezar",
        parrafos: [
          "Los mejores candidatos son tareas repetitivas que siguen un patrón y trabajan sobre documentos o datos: clasificar documentos que llegan por correo, responder las mismas preguntas de clientes o armar el mismo reporte cada semana.",
          "Si una persona puede explicar la tarea en una página, probablemente se puede automatizar total o parcialmente.",
        ],
      },
      {
        h2: "Mide antes de automatizar",
        parrafos: [
          "Anota cuántas horas a la semana se van en esa tarea y cuántos errores produce. Ese número te dice si vale la pena y te permite comprobar después si la automatización funcionó.",
        ],
      },
      {
        h2: "Empieza pequeño y conectado",
        parrafos: [
          "No hace falta cambiar todo el software de la empresa. Un asistente de IA puede trabajar sobre los documentos y datos que ya tienes y entregar el resultado donde tu equipo ya trabaja, por ejemplo WhatsApp, el correo o una hoja de cálculo.",
          "Cuando el primer proceso funciona, se repite la fórmula con el siguiente.",
        ],
      },
      {
        h2: "Qué cuidar",
        parrafos: [
          "Define qué información puede ver el asistente y quién revisa sus resultados al principio. La IA ahorra tiempo en lo repetitivo, pero las decisiones importantes deben seguir teniendo una persona responsable.",
        ],
      },
      {
        h2: "Cómo lo hacemos en CodeJar",
        parrafos: [
          "En CodeJar automatizamos procesos repetitivos y armamos asistentes que trabajan sobre los documentos y datos de la empresa, para negocios de Villavicencio y de toda Colombia. Empezamos con un diagnóstico y te entregamos por escrito el alcance, los tiempos y un precio cerrado.",
        ],
      },
    ],
    enlaces: [
      { texto: "Automatización con IA para empresas", a: "/servicios/automatizacion-ia" },
      { texto: "Integraciones con WhatsApp, ERP y facturación", a: "/servicios/integraciones-apis" },
    ],
  },
];
