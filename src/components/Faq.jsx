import React from "react";

// Acordeón accesible con <details>/<summary>: el contenido está siempre en el DOM.
const Faq = ({ preguntas, id = "preguntas-frecuentes" }) => (
  <section className="tl-faq" aria-labelledby={id}>
    <div className="tl-ruta-head">
      <h2 id={id}>Preguntas frecuentes</h2>
    </div>
    <div className="tl-faq-lista">
      {preguntas.map((f) => (
        <details key={f.pregunta} className="tl-faq-item">
          <summary>{f.pregunta}</summary>
          <p>{f.respuesta}</p>
        </details>
      ))}
    </div>
  </section>
);

export default Faq;
