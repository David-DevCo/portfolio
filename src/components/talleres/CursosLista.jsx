import React from "react";
import { Link, useHistory, useLocation } from "react-router-dom";
import { rutasActivas as rutas, talleresActivos as talleres, fechasVigentes } from "../../data/talleres";
import { IconoTaller } from "./iconos";

const contar = (rutaId) => talleres.filter((t) => t.ruta === rutaId).length;

// conFiltro: muestra el filtro por categoría (página /cursos).
// Sin filtro (home), cada título de categoría lleva a /cursos?categoria=<id>.
const CursosLista = ({ conFiltro = false }) => {
  const location = useLocation();
  const history = useHistory();
  const param = new URLSearchParams(location.search).get("categoria");
  const activa = conFiltro && rutas.some((r) => r.id === param) ? param : "";

  const elegir = (id) => {
    const search = id ? "?categoria=" + id : "";
    history.replace({ pathname: location.pathname, search });
  };

  const visibles = activa ? rutas.filter((r) => r.id === activa) : rutas;

  return (
    <section className="tl-catalogo">
      {conFiltro && (
        <nav className="tl-filtro" aria-label="Filtrar cursos por categoría">
          <button
            type="button"
            className={!activa ? "is-active" : ""}
            aria-pressed={!activa}
            onClick={() => elegir("")}
          >
            Todos <span className="tl-mono">{talleres.length}</span>
          </button>
          {rutas.map((r) => (
            <button
              key={r.id}
              type="button"
              className={activa === r.id ? "is-active" : ""}
              aria-pressed={activa === r.id}
              onClick={() => elegir(r.id)}
            >
              {r.titulo} <span className="tl-mono">{contar(r.id)}</span>
            </button>
          ))}
        </nav>
      )}

      {visibles.map((r) => (
        <div key={r.id} className="tl-ruta">
          <header className="tl-ruta-head">
            <h2>
              {conFiltro ? (
                r.titulo
              ) : (
                <Link to={"/cursos?categoria=" + r.id}>{r.titulo}</Link>
              )}
            </h2>
          </header>
          {talleres
            .filter((t) => t.ruta === r.id)
            .map((t) => (
              <Link key={t.id} to={"/cursos/" + t.id} className="tl-fila">
                <IconoTaller id={t.id} />
                <span className="tl-head-text">
                  <span className="tl-titulo">
                    <span className="tl-num tl-mono">{t.numero}</span>
                    {t.titulo}
                  </span>
                  <span className="tl-enfoque">{t.enfoque}</span>
                  <span className="tl-stack">{t.stack.join(", ")}</span>
                  {fechasVigentes(t) && (
                    <span className="tl-fecha tl-mono">
                      Primer grupo · {t.fechas.texto}
                      {t.lugar ? ` · ${t.lugar}` : ""}
                    </span>
                  )}
                </span>
                <span className="tl-ver">Ver curso →</span>
              </Link>
            ))}
        </div>
      ))}
    </section>
  );
};

export default CursosLista;
