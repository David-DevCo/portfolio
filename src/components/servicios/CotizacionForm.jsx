import React, { useRef, useState } from "react";
import { servicios } from "../../data/servicios";

const CotizacionForm = () => {
  const [nombre, setNombre] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [servicio, setServicio] = useState("");
  const [necesidad, setNecesidad] = useState("");
  const [errores, setErrores] = useState({});
  const nombreRef = useRef(null);
  const necesidadRef = useRef(null);
  const uid = "cot";

  const onSubmit = (e) => {
    e.preventDefault();
    const nuevos = {};
    if (!nombre.trim()) nuevos.nombre = "Escribe tu nombre.";
    if (!necesidad.trim()) nuevos.necesidad = "Cuéntanos qué necesitas resolver.";
    setErrores(nuevos);
    if (nuevos.nombre) {
      if (nombreRef.current) nombreRef.current.focus();
      return;
    }
    if (nuevos.necesidad) {
      if (necesidadRef.current) necesidadRef.current.focus();
      return;
    }
    const s = servicios.find((x) => x.id === servicio);
    const sobre = s ? s.titulo : "un proyecto de software";
    const de = empresa.trim() ? ` de ${empresa.trim()}` : "";
    const msg = `Hola David, soy ${nombre.trim()}${de}. Quiero cotizar ${sobre}.\nNecesito: ${necesidad.trim()}`;
    window.open(
      "https://wa.me/573232805247?text=" + encodeURIComponent(msg),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <form className="tl-form" onSubmit={onSubmit} noValidate>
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
            aria-invalid={errores.nombre ? "true" : "false"}
            aria-describedby={errores.nombre ? uid + "-error-nombre" : undefined}
            onChange={(e) => setNombre(e.target.value)}
          />
          {errores.nombre && (
            <p className="tl-error" id={uid + "-error-nombre"} role="alert">
              {errores.nombre}
            </p>
          )}
        </div>
        <div className="tl-field">
          <label htmlFor={uid + "-empresa"}>Empresa (opcional)</label>
          <input
            id={uid + "-empresa"}
            type="text"
            autoComplete="organization"
            value={empresa}
            onChange={(e) => setEmpresa(e.target.value)}
          />
        </div>
        <div className="tl-field tl-field-full">
          <label htmlFor={uid + "-servicio"}>Servicio</label>
          <select
            id={uid + "-servicio"}
            value={servicio}
            onChange={(e) => setServicio(e.target.value)}
          >
            <option value="">Aún no lo tengo claro</option>
            {servicios.map((s) => (
              <option key={s.id} value={s.id}>
                {s.titulo}
              </option>
            ))}
          </select>
        </div>
        <div className="tl-field tl-field-full">
          <label htmlFor={uid + "-necesidad"}>¿Qué necesitas resolver?</label>
          <textarea
            id={uid + "-necesidad"}
            ref={necesidadRef}
            rows={4}
            required
            value={necesidad}
            aria-invalid={errores.necesidad ? "true" : "false"}
            aria-describedby={errores.necesidad ? uid + "-error-necesidad" : undefined}
            onChange={(e) => setNecesidad(e.target.value)}
          />
          {errores.necesidad && (
            <p className="tl-error" id={uid + "-error-necesidad"} role="alert">
              {errores.necesidad}
            </p>
          )}
        </div>
      </div>
      <button type="submit" className="tl-btn">
        Enviar por WhatsApp
      </button>
      <p className="tl-form-note">
        Se abre WhatsApp con el mensaje listo; solo tienes que enviarlo.
      </p>
    </form>
  );
};

export default CotizacionForm;
