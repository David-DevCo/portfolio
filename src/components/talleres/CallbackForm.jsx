import React, { useRef, useState } from "react";
import { talleresActivos as talleres } from "../../data/talleres";

const HORARIOS = ["Mañana", "Tarde", "Noche"];

const CallbackForm = ({ tallerId = "", compact = false }) => {
  const [nombre, setNombre] = useState("");
  const [curso, setCurso] = useState(tallerId || "");
  const [horario, setHorario] = useState("Tarde");
  const [comentario, setComentario] = useState("");
  const [error, setError] = useState("");
  const nombreRef = useRef(null);
  const uid = compact ? "cb-side" : "cb";

  const onSubmit = (e) => {
    e.preventDefault();
    if (!nombre.trim()) {
      setError("Escribe tu nombre.");
      if (nombreRef.current) nombreRef.current.focus();
      return;
    }
    setError("");
    const t = talleres.find((x) => x.id === curso);
    const sobre = t ? t.titulo : "los talleres (aún no sé cuál)";
    let msg = `Hola David, soy ${nombre.trim()}. Quiero que me contactes sobre ${sobre}. Prefiero en la ${horario.toLowerCase()}.`;
    if (comentario.trim()) msg += `\nComentario: ${comentario.trim()}`;
    window.open(
      "https://wa.me/573232805247?text=" + encodeURIComponent(msg),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <form
      className={"tl-form" + (compact ? " is-compact" : "")}
      onSubmit={onSubmit}
      noValidate
    >
      <div className="tl-form-grid">
        <div className="tl-field">
          <label htmlFor={uid + "-nombre"}>Nombre</label>
          <input
            id={uid + "-nombre"}
            ref={nombreRef}
            type="text"
            required
            autoComplete="name"
            value={nombre}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? uid + "-error" : undefined}
            onChange={(e) => setNombre(e.target.value)}
          />
          {error && (
            <p className="tl-error" id={uid + "-error"} role="alert">
              {error}
            </p>
          )}
        </div>
        <div className="tl-field">
          <label htmlFor={uid + "-curso"}>Curso</label>
          <select
            id={uid + "-curso"}
            value={curso}
            onChange={(e) => setCurso(e.target.value)}
          >
            <option value="">Aún no sé, quiero orientación</option>
            {talleres.map((t) => (
              <option key={t.id} value={t.id}>
                {t.numero} — {t.titulo}
              </option>
            ))}
          </select>
        </div>
        <div className="tl-field">
          <label htmlFor={uid + "-horario"}>
            ¿Cuándo te puedo escribir o llamar?
          </label>
          <select
            id={uid + "-horario"}
            value={horario}
            onChange={(e) => setHorario(e.target.value)}
          >
            {HORARIOS.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
        </div>
        <div className="tl-field tl-field-full">
          <label htmlFor={uid + "-comentario"}>Comentario (opcional)</label>
          <textarea
            id={uid + "-comentario"}
            rows={3}
            value={comentario}
            onChange={(e) => setComentario(e.target.value)}
          />
        </div>
      </div>
      <button type="submit" className="tl-btn">
        Pedir que me contacten
      </button>
      <p className="tl-form-note">
        Se abre WhatsApp con el mensaje listo; solo tienes que enviarlo.
      </p>
    </form>
  );
};

export default CallbackForm;
