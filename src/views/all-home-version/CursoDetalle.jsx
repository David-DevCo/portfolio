import React from "react";
import { Link, Redirect, useParams } from "react-router-dom";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/FooterAnimation";
import useDocumentTitle from "../../components/useDocumentTitle";
import { FloatingWhatsApp } from "react-floating-whatsapp-button";
import "react-floating-whatsapp-button/dist/index.css";
import { rutas, talleres } from "../../data/talleres";
import CallbackForm from "../../components/talleres/CallbackForm";
import Instructor from "../../components/talleres/Instructor";
import { IconoTaller } from "../../components/talleres/iconos";

const CursoDetalle = () => {
  const { id } = useParams();
  const t = talleres.find((x) => x.id === id);
  useDocumentTitle(t ? `${t.titulo} - David Ramirez` : "Cursos - David Ramirez");

  if (!t) return <Redirect to="/cursos" />;

  const ruta = rutas.find((r) => r.id === t.ruta);
  const datos = [
    ["Duración", "4 semanas"],
    ["Formato", "Sesiones prácticas + entrega semanal"],
    ["Requisitos", "Independiente, no necesitas otro taller antes"],
    ["Stack", t.stack.join(", ")],
  ];

  return (
    <div className="home-dark">
      <Header />

      <main className="talleres-page">
        <Link to="/cursos" className="tl-volver tl-mono">
          ← Todos los cursos
        </Link>

        <header className="tl-detalle-head">
          <p className="tl-label">
            Taller {t.numero}
            {ruta ? ` · ${ruta.titulo}` : ""}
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
          </div>
          <aside className="tl-detalle-side">
            <h3>Pide información de este curso</h3>
            <CallbackForm key={t.id} tallerId={t.id} compact />
          </aside>
        </div>

        <section className="tl-otros">
          <h2>Otros cursos</h2>
          <ul>
            {talleres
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

        <Instructor />
      </main>

      <FloatingWhatsApp
        zIndex="1"
        phone="+573232805247"
        popupMessage={`Hola, quiero información sobre ${t.titulo}`}
        accountName="David Ramirez"
      />

      <Footer />
    </div>
  );
};

export default CursoDetalle;
