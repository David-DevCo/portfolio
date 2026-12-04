import React from "react";
import ListaExperiencias from "./ListaExperiencias";

const Instructor = () => (
  <section className="tl-instructor">
    <div className="tl-instructor-col">
      <h2>Quién lo enseña</h2>
      <p>
        Soy David Ramirez, desarrollador de software. Enseño lo que he usado en
        proyectos en producción: los errores que he cometido, las decisiones que
        tomaría de nuevo y las que no.
      </p>
      <img src="/img/about/me_2026.jpeg" alt="David Ramirez" />
    </div>
    <div className="tl-instructor-col">
      <h2>Dónde he aplicado lo que enseño</h2>
      <ListaExperiencias />
    </div>
  </section>
);

export default Instructor;
