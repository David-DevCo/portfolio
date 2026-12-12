export const rutas = [
  { id: "desarrollo-web", activa: true, numero: "1", titulo: "Desarrollo Web Full Stack" },
  { id: "aplicaciones-mvp", activa: true, numero: "2", titulo: "Apps Móviles MVP con Flutter" },
  {
    id: "agentes-ia",
    activa: false,
    numero: "1",
    titulo: "Desarrollo de Software con agentes de IA",
  },
  {
    id: "aplicaciones",
    activa: false,
    numero: "2",
    titulo: "Desarrollo de aplicaciones",
  },
  {
    id: "nube",
    activa: false,
    numero: "3",
    titulo: "Nube",
  },
  {
    id: "datos-seguridad",
    activa: false,
    numero: "4",
    titulo: "Datos y seguridad",
  },
  {
    id: "fundamentos",
    activa: false,
    numero: "5",
    titulo: "Fundamentos y backend",
  },
];

export const requisitosMinimos = [
  "Tener 16 años o más",
  "Portátil propio: mínimo 4 GB de RAM (recomendado 8 GB)",
  "Sistema operativo Windows, Linux o macOS",
];

// Horarios disponibles sujetos a demanda y conformación de grupo
export const horariosDisponibles = [
  { id: "manana", titulo: "Jornada Mañana", horario: "Lunes a viernes, 8:00 a. m. – 12:00 p. m.", intensidad: "80 horas (4 semanas)" },
  { id: "noche", titulo: "Jornada Noche", horario: "Lunes a viernes, 6:00 p. m. – 10:00 p. m.", intensidad: "80 horas (4 semanas)" },
];

export const fechasVigentes = (t) =>
  Boolean(t.fechas) && new Date(t.fechas.fin + "T23:59:59") >= new Date();

export const talleres = [
  {
    id: "fullstack-js",
    numero: "01",
    ruta: "desarrollo-web",
    fechas: null, // Se asigna según demanda de horario (8am-12pm o 6pm-10pm)
    activo: true,
    lugar: "Instituto IDEGO",
    direccion: "Cl. 16 #40A-40, Villavicencio",
    horario: "Lunes a viernes, 4 horas diarias (8:00 a. m. – 12:00 p. m. o 6:00 p. m. – 10:00 p. m.)",
    intensidad: "80 horas",
    titulo: "Desarrollo Web Full Stack desde Cero con JavaScript",
    tituloCorto: "Web Full Stack con JavaScript",
    enfoque: "Construcción paso a paso de un sistema web completo usando JavaScript de punta a punta: lógica de programación, protocolo HTTP (Request/Response), asincronía (async/await), API REST en Node.js/Express, base de datos SQL e interfaz web conectada.",
    paraQuien: "No necesitas experiencia previa en programación; empezamos por la lógica. Es para quienes quieren dejar los tutoriales sueltos, entender cómo se construye, conecta y depura un sistema web real desde cero, y poder construir y operar por su cuenta sus propias herramientas.",
    stack: ["JavaScript", "Node.js", "Express", "SQL", "HTTP / JSON", "HTML / CSS", "Git / GitHub", "Linux", "AWS / GCP"],
    semanas: [
      { titulo: "Lógica en JavaScript y Servidor HTTP a Mano", contenido: "Estructuras de control, colecciones, asincronía (async/await con try/catch) y creación de un servidor HTTP nativo en Node.js entendiendo Request, Response, headers, códigos de estado y diagnóstico básico por capas (Modelo OSI)." },
      { titulo: "API REST y Base de Datos Real", contenido: "Rutas y controladores con Express, validaciones, modelado de tablas en SQL, consultas esenciales y persistencia real de datos." },
      { titulo: "Interfaz Web en JavaScript Conectada al Sistema", contenido: "Manipulación del DOM, gestión de estado en pantalla, consumo de la API con fetch y seguimiento completo del flujo desde el clic hasta la base de datos." },
      { titulo: "Servidor Linux, Seguridad Básica y Despliegue en la Nube (AWS o GCP)", contenido: "Terminal y SSH en un servidor Linux, configuración con .env y manejo de credenciales, HTTPS/TLS, lectura de logs y errores de red, autenticación básica, flujo con Git/GitHub y publicación del sistema completo en una instancia de AWS o GCP." },
    ],
    entregable: "Tu primera pieza operativa: un sistema web full stack construido desde cero con JavaScript, con API REST propia, base de datos relacional e interfaz desplegada en producción, listo para mostrar o usar.",
  },
  {
    id: "flutter-firebase-mvp",
    numero: "02",
    ruta: "aplicaciones-mvp",
    fechas: null,
    activo: true,
    lugar: "Instituto IDEGO",
    direccion: "Cl. 16 #40A-40, Villavicencio",
    horario: "Lunes a viernes, 4 horas diarias (8:00 a. m. – 12:00 p. m. o 6:00 p. m. – 10:00 p. m.)",
    intensidad: "80 horas",
    titulo: "Creación de Apps Móviles y MVPs con Flutter y Firebase",
    tituloCorto: "Apps Móviles MVP con Flutter y Firebase",
    enfoque: "Diseño, desarrollo y publicación rápida de aplicaciones móviles multiplataforma conectadas a servicios gestionados en la nube (autenticación, base de datos en tiempo real y almacenamiento) para validar productos en tiempo récord.",
    paraQuien: "Emprendedores técnicos, personas con bases de programación o egresados del taller Web Full Stack que quieren construir y operar por su cuenta una aplicación móvil funcional en Android/iOS, sin levantar infraestructura backend desde cero.",
    stack: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "Firebase Storage", "Git"],
    semanas: [
      { titulo: "Dart Esencial y Arquitectura de Pantallas en Flutter", contenido: "Sintaxis clave de Dart, StatelessWidget / StatefulWidget, diseño responsivo, temas y navegación fluida entre vistas." },
      { titulo: "Formularios, Estado Local y Consumo de Datos", contenido: "Validación de entradas, listas dinámicas, operaciones asíncronas (async/await), peticiones HTTP/JSON y manejo de estados de carga y error en pantalla." },
      { titulo: "Backend Serverless con Firebase", contenido: "Autenticación de usuarios (correo/Google), modelado de colecciones y documentos en Cloud Firestore, reglas de seguridad para no exponer datos en el cliente y subida de archivos en Storage." },
      { titulo: "Integración Final, Pruebas y App en el Teléfono", contenido: "Sincronización en tiempo real, depuración en dispositivo físico, empaquetado de prueba e instalación de tu MVP funcional en un celular." },
    ],
    entregable: "Tu primer MVP operativo: una app móvil instalada en tu celular, con registro de usuarios, base de datos en tiempo real y carga de archivos sobre Firebase, lista para validar con usuarios reales.",
  },
  {
    id: "flutter-agentes-ia",
    numero: "01",
    ruta: "agentes-ia",
    activo: false,
    fechas: null,
    lugar: "Instituto IDEGO",
    direccion: "Cl. 16 #40A-40, Villavicencio",
    horario: "Lunes a viernes, 4 horas diarias",
    intensidad: "80 horas",
    titulo: "Creación de Aplicaciones Móviles con Flutter y Agentes de IA",
    tituloCorto: "Apps móviles con Flutter y agentes de IA",
    enfoque:
      "Construcción de una app móvil real con Flutter trabajando con un equipo de agentes de IA orquestado desde Visual Studio Code: un orquestador que decide y revisa, un lector que explora el código y un implementador que escribe los cambios.",
    paraQuien:
      "Personas que ya programan en cualquier lenguaje y quieren sacar su primera app móvil usando agentes de IA sin perder el control del código. No necesitas experiencia previa en Flutter ni en Dart.",
    stack: ["Flutter", "Dart", "Visual Studio Code", "Claude Code", "Subagentes", "Git"],
    semanas: [
      {
        titulo: "VS Code, Dart y Primeros Widgets",
        contenido:
          "Interfaz de Visual Studio Code, Git y terminal integrada; sintaxis clave de Dart, StatelessWidget / StatefulWidget, layout y navegación. Instalación del agente y reglas del proyecto en CLAUDE.md.",
      },
      {
        titulo: "Orquestación: Orquestador, Lector e Implementador",
        contenido:
          "Definición de cada agente en .claude/agents, herramientas y modelo por rol; delegar pantallas, formularios y listas con un plan cerrado y criterio de aceptación, y revisar el diff antes de aceptarlo.",
      },
      {
        titulo: "Datos, APIs y Estado con Agentes",
        contenido:
          "Peticiones HTTP, serialización JSON, almacenamiento local y gestión de estado, construidos por el implementador y revisados por el orquestador; cómo detectar y corregir los errores del agente.",
      },
      {
        titulo: "Pulido, Pruebas y App en el Celular",
        contenido:
          "Experiencia en pantalla real, depuración, pruebas básicas, empaquetado de prueba e instalación en un teléfono; presentación del proyecto y del flujo de agentes.",
      },
    ],
    entregable:
      "Una app móvil en Flutter instalada en tu celular, construida con tu equipo de agentes configurado (orquestador, lector e implementador), con historial de commits y una nota de qué revisaste y corregiste a mano.",
  },
  {
    id: "flutter",
    numero: "02",
    ruta: "aplicaciones",
    activo: false,
    titulo: "Desarrollo Móvil con Flutter",
    enfoque:
      "Creación de aplicaciones móviles multiplataforma fluidas con Dart, widgets componibles, estado y consumo de datos.",
    paraQuien:
      "Personas con algo de experiencia programando que quieren publicar una app móvil para Android y iOS con un solo código base.",
    stack: ["Dart", "Flutter", "Widgets", "REST / JSON"],
    semanas: [
      {
        titulo: "Dart y Arquitectura de Widgets",
        contenido:
          "Sintaxis clave de Dart, StatelessWidget / StatefulWidget, layout, temas y navegación.",
      },
      {
        titulo: "Formularios, Listas y Estado",
        contenido:
          "Entradas de usuario, listas dinámicas, gestión de estado limpia y separación de UI y lógica.",
      },
      {
        titulo: "Datos, APIs y Persistencia Local",
        contenido:
          "Peticiones HTTP, serialización JSON, almacenamiento local y manejo de estados de carga/error.",
      },
      {
        titulo: "Pulido UX y Compilación en Dispositivo",
        contenido:
          "Experiencia en pantalla real, depuración, estructura escalable y empaquetado de prueba.",
      },
    ],
    entregable:
      "Una app móvil que consume una API, guarda datos en el dispositivo y queda instalada y funcionando en un teléfono real.",
  },
  {
    id: "web-js",
    numero: "03",
    ruta: "aplicaciones",
    activo: false,
    titulo: "Desarrollo Web: JavaScript, Express y React",
    enfoque:
      "Construcción de aplicaciones web modernas separando backend API en Node/Express y frontend interactivo en React.",
    paraQuien:
      "Personas que conocen HTML y CSS, o algo de programación, y quieren armar una aplicación web completa con un backend y un frontend separados.",
    stack: ["JavaScript", "Node.js", "Express", "React"],
    semanas: [
      {
        titulo: "JavaScript Moderno y Node/Express",
        contenido:
          "ES6+, asincronía (async/await), servidores HTTP, rutas, middlewares y estructura REST.",
      },
      {
        titulo: "API, Persistencia y Validación",
        contenido:
          "Conexión a base de datos, controladores, manejo de errores, autenticación básica y consumo de endpoints.",
      },
      {
        titulo: "React y Estado de Interfaz",
        contenido:
          "Componentes, props, hooks (useState, useEffect), formularios, rutas y consumo de API.",
      },
      {
        titulo: "Integración Fullstack y Despliegue",
        contenido:
          "Conexión extremo a extremo, manejo de estados de carga/error y publicación de un proyecto funcional.",
      },
    ],
    entregable:
      "Una aplicación fullstack publicada en internet, con API en Express, interfaz en React y autenticación básica.",
  },
  {
    id: "cloud",
    numero: "04",
    ruta: "nube",
    activo: false,
    titulo: "Arquitectura en la Nube con GCP y AWS",
    enfoque:
      "Diseño y despliegue de infraestructuras escalables, seguras y costo-eficientes comparando conceptos clave en AWS y Google Cloud.",
    paraQuien:
      "Desarrolladores que ya despliegan aplicaciones, aunque sea en un solo servidor, y quieren pasar a una arquitectura en la nube que aguante tráfico y fallos.",
    stack: ["AWS", "Google Cloud", "VPC", "IAM", "Contenedores"],
    semanas: [
      {
        titulo: "Fundamentos Cloud y Equivalencias AWS vs. GCP",
        contenido:
          "Regiones/zonas, cómputo, almacenamiento y redes; mapeo práctico entre servicios de ambos proveedores.",
      },
      {
        titulo: "Cómputo, Contenedores y Redes",
        contenido:
          "VPC/redes, seguridad perimetral, máquinas virtuales y contenedores/servicios gestionados.",
      },
      {
        titulo: "Datos, IAM y Observabilidad",
        contenido:
          "Gestión de identidades y accesos (IAM), bases de datos gestionadas, logs, métricas y alertas.",
      },
      {
        titulo: "Arquitectura Resiliente y Control de Costos",
        contenido:
          "Alta disponibilidad, desacoplamiento, presupuestos/alertas de facturación y defensa de una arquitectura propuesta.",
      },
    ],
    entregable:
      "Una arquitectura propuesta y desplegada con alta disponibilidad, alertas de facturación y un documento donde defiendes cada decisión.",
  },
  {
    id: "analisis-datos",
    numero: "05",
    ruta: "datos-seguridad",
    activo: false,
    titulo: "Análisis de Datos con Python",
    enfoque:
      "Limpieza, exploración, transformación y visualización de datos para tomar decisiones basadas en evidencia.",
    paraQuien:
      "Personas que manejan datos en hojas de cálculo y quieren pasar a Python para analizarlos de forma reproducible, sin necesidad de ser programadores.",
    stack: ["Python", "NumPy", "Pandas", "Matplotlib", "Seaborn", "Plotly"],
    semanas: [
      {
        titulo: "Python para Datos y NumPy/Pandas",
        contenido:
          "Estructuras tabulares, filtrado, agrupación, merge y tratamiento de valores nulos o duplicados.",
      },
      {
        titulo: "Limpieza y Análisis Exploratorio (EDA)",
        contenido:
          "Detección de anomalías, distribuciones, correlaciones y preguntas de negocio sobre datasets reales.",
      },
      {
        titulo: "Visualización y Storytelling",
        contenido:
          "Gráficos claros y útiles con Matplotlib/Seaborn/Plotly para comunicar hallazgos sin saturar.",
      },
      {
        titulo: "Pipeline y Reporte Final",
        contenido:
          "Automatización de limpieza/análisis en un script o notebook reproducible y presentación de conclusiones.",
      },
    ],
    entregable:
      "Un notebook reproducible que limpia y analiza un dataset real, con gráficos y un reporte corto de conclusiones.",
  },
  {
    id: "ciberseguridad",
    numero: "06",
    ruta: "datos-seguridad",
    activo: false,
    titulo: "Ciberseguridad",
    enfoque:
      "Fundamentos prácticos de seguridad ofensiva/defensiva, superficie de ataque, hardening y buenas prácticas en aplicaciones y sistemas.",
    paraQuien:
      "Desarrolladores y administradores de sistemas que quieren entender cómo se ataca una aplicación para poder defenderla mejor.",
    stack: ["OWASP Top 10", "Redes", "TLS", "Hardening", "Logs"],
    semanas: [
      {
        titulo: "Fundamentos, Amenazas y Redes",
        contenido:
          "Triada CIA, modelado de amenazas, protocolos de red, puertos, DNS, TLS y vectores comunes.",
      },
      {
        titulo: "Seguridad en Aplicaciones Web",
        contenido:
          "OWASP Top 10, inyecciones, autenticación/sesiones, control de acceso, CORS y validación de entradas.",
      },
      {
        titulo: "Hardening, Identidad y Respuesta",
        contenido:
          "Gestión de secretos, principio de mínimo privilegio, registros/logs, detección y contención básica de incidentes.",
      },
      {
        titulo: "Auditoría Práctica y Plan de Mitigación",
        contenido:
          "Revisión de vulnerabilidades en un entorno de laboratorio y documento de remediación priorizada.",
      },
    ],
    entregable:
      "Un informe de auditoría de una aplicación en laboratorio, con las vulnerabilidades encontradas y un plan de remediación priorizado.",
  },
  {
    id: "bases-de-datos",
    numero: "07",
    ruta: "fundamentos",
    activo: false,
    titulo: "Bases de Datos Relacionales y No Relacionales",
    enfoque:
      "Diseño de datos, normalización, consultas eficientes, índices y cuándo elegir SQL frente a NoSQL.",
    paraQuien:
      "Desarrolladores que consumen una base de datos todos los días pero nunca diseñaron una desde cero, o que quieren entender por qué sus consultas se vuelven lentas.",
    stack: ["SQL", "Normalización", "Índices", "NoSQL documental"],
    semanas: [
      {
        titulo: "Modelo Relacional y SQL",
        contenido:
          "Entidad-relación, normalización, claves, JOINs, agregaciones y transacciones.",
      },
      {
        titulo: "Optimización Relacional",
        contenido:
          "Índices, planes de ejecución, vistas, procedimientos/funciones y diseño para integridad.",
      },
      {
        titulo: "Bases de Datos No Relacionales",
        contenido:
          "Modelos documental, clave-valor y colecciones; diseño orientado a consultas y desnormalización controlada.",
      },
      {
        titulo: "Arquitectura Híbrida y Proyecto",
        contenido:
          "Elección de motor según caso de uso, migraciones, respaldo y modelado de una app real.",
      },
    ],
    entregable:
      "El modelo de datos completo de una app real, con una parte en SQL y otra en NoSQL, scripts de migración y un plan de respaldo.",
  },
  {
    id: "poo",
    numero: "08",
    ruta: "fundamentos",
    activo: false,
    titulo: "Programación Orientada a Objetos (POO)",
    enfoque:
      "Modelado limpio, encapsulamiento, herencia, polimorfismo, composición y principios SOLID aplicados a código real.",
    paraQuien:
      "Personas que ya escriben código en cualquier lenguaje y quieren dejar de tener todo en un solo archivo.",
    stack: ["POO", "SOLID", "Patrones de diseño", "Refactorización"],
    semanas: [
      {
        titulo: "Fundamentos y Modelado",
        contenido:
          "Clases, objetos, estado, comportamiento, constructores y diseño de entidades del dominio.",
      },
      {
        titulo: "Encapsulamiento y Herencia",
        contenido:
          "Visibilidad, propiedades/métodos, jerarquías, clases abstractas e interfaces/contratos.",
      },
      {
        titulo: "Polimorfismo y Composición",
        contenido:
          "Sustitución, desacoplamiento, composition over inheritance e inyección de dependencias.",
      },
      {
        titulo: "Buenas Prácticas y Proyecto",
        contenido:
          "Principios SOLID, patrones básicos y refactorización de un sistema completo.",
      },
    ],
    entregable:
      "Un sistema de inventario refactorizado con SOLID, con diagrama de clases y pruebas básicas.",
  },
  {
    id: "laravel",
    numero: "09",
    ruta: "fundamentos",
    activo: false,
    titulo: "Desarrollo Web Full / Monolítico con Stack Laravel",
    enfoque:
      "Desarrollo ágil de aplicaciones web completas bajo arquitectura MVC monolítica con Laravel.",
    paraQuien:
      "Quienes ya programan en PHP, o en otro lenguaje, y necesitan sacar una aplicación web con usuarios, roles y base de datos sin armar todo a mano.",
    stack: ["PHP", "Laravel", "Eloquent", "Blade"],
    semanas: [
      {
        titulo: "Ecosistema y Rutas/Controladores",
        contenido:
          "Estructura de proyecto, rutas, controladores, peticiones, validación y arquitectura MVC.",
      },
      {
        titulo: "Eloquent ORM y Base de Datos",
        contenido:
          "Migraciones, seeders, modelos, relaciones (1:N, N:M) y consultas expresivas.",
      },
      {
        titulo: "Vistas, Formularios y Autenticación",
        contenido:
          "Blade / componentes de interfaz, sesiones, protección de rutas, roles/permisos y subida de archivos.",
      },
      {
        titulo: "Flujos Completos y Despliegue",
        contenido:
          "Notificaciones/colas o eventos básicos, pruebas esenciales y puesta en marcha de una app web completa.",
      },
    ],
    entregable:
      "Una aplicación web en Laravel con login, roles, subida de archivos y notificaciones, desplegada en un servidor y con pruebas esenciales.",
  },
];

export const talleresActivos = talleres.filter((t) => t.activo);

export const rutasActivas = rutas.filter(
  (r) => r.activa && talleresActivos.some((t) => t.ruta === r.id)
);
