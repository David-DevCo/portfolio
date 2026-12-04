import React from "react";
import { experiencias } from "../portfolio/ExperienciasCarrusel";

const ListaExperiencias = () => (
  <ul className="tl-exp">
    {experiencias.map((exp) => (
      <li key={exp.company}>
        <a href={exp.link} target="_blank" rel="noopener noreferrer">
          {exp.company}
        </a>
        <div>
          <strong>{exp.title}</strong>
          <span>{exp.description}</span>
        </div>
      </li>
    ))}
  </ul>
);

export default ListaExperiencias;
