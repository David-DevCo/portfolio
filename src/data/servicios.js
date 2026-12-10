import { FiMonitor, FiSmartphone, FiCpu, FiLink, FiCloud, FiTool } from "react-icons/fi";
import { serviciosLista } from "./serviciosLista";

const iconos = {
  web: FiMonitor,
  movil: FiSmartphone,
  ia: FiCpu,
  integraciones: FiLink,
  nube: FiCloud,
  soporte: FiTool,
};

export const servicios = serviciosLista.map((s) => ({ ...s, icono: iconos[s.id] }));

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
