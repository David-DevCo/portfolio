export const rutas = [
  {
    id: "agentes-ia",
    numero: "1",
    titulo: "Desarrollo de Software con agentes de IA",
  },
  {
    id: "aplicaciones",
    numero: "2",
    titulo: "Desarrollo de aplicaciones",
  },
  {
    id: "nube",
    numero: "3",
    titulo: "Nube",
  },
  {
    id: "datos-seguridad",
    numero: "4",
    titulo: "Datos y seguridad",
  },
  {
    id: "fundamentos",
    numero: "5",
    titulo: "Fundamentos y backend",
  },
];

// Requisitos mínimos para inscribirse (aplican a todos los talleres)
export const requisitosMinimos = [
  "Tener 16 años o más",
  "Portátil propio: mínimo 4 GB de RAM (recomendado 8 GB)",
  "Sistema operativo Windows, Linux o macOS",
];

// true si el taller tiene fechas publicadas y aún no ha terminado
export const fechasVigentes = (t) =>
  Boolean(t.fechas) && new Date(t.fechas.fin + "T23:59:59") >= new Date();

export const talleres = [
  {
    id: "flutter-agentes-ia",
    numero: "01",
    ruta: "agentes-ia",
    fechas: {
      inicio: "2027-01-04",
      fin: "2027-01-29",
      texto: "4 al 29 de enero de 2027",
    },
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
