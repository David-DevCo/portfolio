import { FiBox, FiDatabase, FiShield, FiCloud } from "react-icons/fi";
import {
  SiReact,
  SiLaravel,
  SiPython,
  SiFlutter,
  SiJavascript,
} from "react-icons/si";

// Un ícono por taller (id de src/data/talleres.js)
export const iconos = {
  poo: FiBox,
  "bases-de-datos": FiDatabase,
  "web-js": SiReact,
  laravel: SiLaravel,
  "analisis-datos": SiPython,
  ciberseguridad: FiShield,
  flutter: SiFlutter,
  cloud: FiCloud,
  "flutter-agentes-ia": SiFlutter,
  "fullstack-js": SiJavascript,
  "flutter-firebase-mvp": SiFlutter,
};

export const IconoTaller = ({ id, className = "tl-icono" }) => {
  const Icono = iconos[id] || FiBox;
  return (
    <span className={className} aria-hidden="true">
      <Icono />
    </span>
  );
};
