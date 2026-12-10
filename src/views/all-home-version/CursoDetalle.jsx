import BloquesDeco from "../../components/BloquesDeco";
import React from "react";
import { Link, Redirect, useParams } from "react-router-dom";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/FooterAnimation";
import useSeo from "../../components/useSeo";
import { seoCurso, seoCursos } from "../../data/seo";
import { FloatingWhatsApp } from "react-floating-whatsapp-button";
import "react-floating-whatsapp-button/dist/index.css";
import { rutas, talleres, talleresActivos, fechasVigentes, requisitosMinimos } from "../../data/talleres";
import CallbackForm from "../../components/talleres/CallbackForm";
import Instructor from "../../components/talleres/Instructor";
import { IconoTaller } from "../../components/talleres/iconos";
import Faq from "../../components/Faq";
import { faqCurso } from "../../data/faq";

const CursoDetalle = () => {
  const { id } = useParams();
  const found = talleres.find((x) => x.id === id);
  const t = found && found.activo ? found : null;
  useSeo(t ? seoCurso(t) : seoCursos);

  if (!t) return <Redirect to="/cursos" />;

  const ruta = rutas.find((r) => r.id === t.ruta);
  const conFechas = fechasVigentes(t);
  const datos = [
    ...(conFechas ? [["Fechas", t.fechas.texto]] : []),
    ...(t.lugar ? [["Lugar", t.direccion ? `${t.lugar} · ${t.direccion}` : t.lugar]] : []),
    ...(t.horario ? [["Horario", t.horario]] : []),
    ["Duración", t.intensidad ? `4 semanas · ${t.intensidad}` : "4 semanas"],
    ["Formato", "Sesiones prácticas + entrega semanal"],
    ["Otros talleres", "Independiente, no necesitas otro antes"],
    ["Stack", t.stack.join(", ")],
  ];

  return (
    <div className="home-dark">
      <Header />

      <main className="talleres-page">
        <BloquesDeco className="bloques-deco--margen" />
        <Link to="/cursos" className="tl-volver tl-mono">
          ← Todos los cursos
        </Link>

        <header className="tl-detalle-head">
          <p className="tl-label">
            Taller {t.numero}
            {ruta ? ` · ${ruta.titulo}` : ""}
            {conFechas ? " · Primer grupo" : ""}
          </p>
          <div className="tl-detalle-titulo">
            <IconoTaller id={t.id} className="tl-icono tl-icono-lg" />
            <h1>{t.titulo}</h1>
          </div>
          <p className="tl-lead">{t.enfoque}</p>
          <dl className="tl-formato">
            {datos.map(([k, v]) => (
              <div key={k} className="tl-formato-row">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="tl-descarga">
            <a
              className="tl-link"
              href={"/brochures/" + t.id + ".pdf"}
              download={"CodeJar - " + t.titulo + ".pdf"}
            >
              Descargar brochure (PDF) ↓
            </a>
            {" · "}
            <a
              className="tl-link"
              href={"/cursos/" + t.id + "/brochure"}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver brochure ↗
            </a>
          </p>
        </header>

        <div className="tl-detalle-grid">
          <div className="tl-detalle-main">
            <h2>¿Para quién es?</h2>
            <p>{t.paraQuien}</p>
            <h2>Temario</h2>
            <ol className="tl-temario">
              {t.semanas.map((s, i) => (
                <li key={s.titulo}>
                  <span className="tl-mono">Semana {i + 1}</span>
                  <div>
                    <strong>{s.titulo}</strong>
                    <p>{s.contenido}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h2>Entregable final</h2>
            <p className="tl-entregable">{t.entregable}</p>
            <h2>Requisitos mínimos</h2>
            <ul className="tl-requisitos">
              {requisitosMinimos.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <aside className="tl-detalle-side">
            <h3>Pide información de este curso</h3>
            <CallbackForm key={t.id} tallerId={t.id} compact />
          </aside>
        </div>

        <section className="tl-otros">
          <h2>Otros cursos</h2>
          <ul>
            {talleresActivos
              .filter((x) => x.id !== t.id)
              .map((x) => (
                <li key={x.id}>
                  <Link to={"/cursos/" + x.id}>
                    <IconoTaller id={x.id} className="tl-icono tl-icono-sm" />
                    {x.titulo}
                  </Link>
                </li>
              ))}
          </ul>
        </section>

        <Faq preguntas={faqCurso(t)} />

        <Instructor />
      </main>

      <FloatingWhatsApp
        zIndex="1"
        phone="+573232805247"
        popupMessage={`Hola, quiero información sobre ${t.titulo}`}
        accountName="David Murillo"
      />

      <Footer />
    </div>
  );
};

export default CursoDetalle;
