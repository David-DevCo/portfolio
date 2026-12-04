import { FiMonitor, FiSmartphone, FiCpu, FiLink, FiCloud, FiTool } from "react-icons/fi";

export const servicios = [
  {
    id: "web",
    titulo: "Aplicaciones web a la medida",
    descripcion:
      "Sistemas internos, portales de clientes y paneles administrativos hechos para la forma en que trabaja tu empresa.",
    ejemplos: ["Inventario y facturación", "Portal de clientes", "Panel de reportes"],
    icono: FiMonitor,
  },
  {
    id: "movil",
    titulo: "Apps móviles",
    descripcion:
      "Apps para Android e iOS con Flutter, conectadas a tu sistema.",
    ejemplos: ["App para vendedores en campo", "Pedidos y domicilios", "App para clientes"],
    icono: FiSmartphone,
  },
  {
    id: "ia",
    titulo: "Automatización y agentes de IA",
    descripcion:
      "Automatizamos procesos repetitivos y armamos asistentes que trabajan sobre los documentos y datos de la empresa.",
    ejemplos: [
      "Clasificación de documentos",
      "Asistente para atención al cliente",
      "Reportes automáticos",
    ],
    icono: FiCpu,
  },
  {
    id: "integraciones",
    titulo: "Integraciones y APIs",
    descripcion:
      "Conectamos el software que ya usas: facturación electrónica, pasarelas de pago, ERP y WhatsApp.",
    ejemplos: ["Facturación electrónica DIAN", "Pasarelas de pago", "Sincronización con ERP"],
    icono: FiLink,
  },
  {
    id: "nube",
    titulo: "Nube e infraestructura",
    descripcion:
      "Despliegue y migración a AWS o Google Cloud, con respaldos, monitoreo y control de costos.",
    ejemplos: ["Migración a la nube", "Respaldos y monitoreo", "Control de costos"],
    icono: FiCloud,
  },
  {
    id: "soporte",
    titulo: "Mantenimiento y rescate de proyectos",
    descripcion:
      "Tomamos un sistema existente, lo documentamos, corregimos las fallas y seguimos evolucionándolo.",
    ejemplos: ["Documentación del sistema", "Corrección de fallas", "Nuevas funciones"],
    icono: FiTool,
  },
];

export const proceso = [
  {
    titulo: "Diagnóstico",
    texto:
      "Nos reunimos para entender el problema, en persona en Villavicencio o de forma virtual.",
  },
  {
    titulo: "Propuesta",
    texto: "Te entregamos por escrito el alcance, los tiempos y un precio cerrado.",
  },
  {
    titulo: "Desarrollo por entregas",
    texto: "Cada una o dos semanas ves avances funcionando.",
  },
  {
    titulo: "Puesta en marcha y soporte",
    texto:
      "Capacitamos a tu equipo y te acompañamos después del lanzamiento.",
  },
];
