import React from "react";

// Escalera decorativa de 5 bloques en el borde derecho del contenedor padre.
// El padre debe tener position: relative y overflow: hidden.
const BloquesDeco = ({ className = "" }) => (
  <div className={`bloques-deco ${className}`.trim()} aria-hidden="true">
    <span />
    <span />
    <span />
    <span />
    <span />
  </div>
);

export default BloquesDeco;
