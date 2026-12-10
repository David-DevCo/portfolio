import React from "react";
import { Link, Redirect, useParams } from "react-router-dom";
import useSeo from "../../components/useSeo";
import { seoBrochure, seoCursos } from "../../data/seo";
import { talleres } from "../../data/talleres";

const CursoBrochure = () => {
  const { id } = useParams();
  const found = talleres.find((x) => x.id === id);
  const t = found && found.activo ? found : null;
  useSeo(t ? seoBrochure(t) : seoCursos);

  if (!t) return <Redirect to="/cursos" />;

  return (
    <div className="home-dark tl-brochure">
      <div className="tl-brochure-bar">
        <Link to={"/cursos/" + t.id}>← Volver al curso</Link>
        <h1>{t.titulo}</h1>
        <a href={"/brochures/" + t.id + ".pdf"} download={"CodeJar - " + t.titulo + ".pdf"}>
          Descargar PDF ↓
        </a>
      </div>
      <iframe title={"Brochure de " + t.titulo} src={"/brochures/" + t.id + ".html"} />
    </div>
  );
};

export default CursoBrochure;
