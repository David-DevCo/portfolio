import React from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/FooterAnimation";
import useDocumentTitle from "../../components/useDocumentTitle";
import { FloatingWhatsApp } from "react-floating-whatsapp-button";
import "react-floating-whatsapp-button/dist/index.css";
import CursosLista from "../../components/talleres/CursosLista";
import CallbackForm from "../../components/talleres/CallbackForm";
import Instructor from "../../components/talleres/Instructor";

const formato = [
  ["Duración", "4 semanas"],
  ["Formato", "Sesiones prácticas + entrega semanal"],
  ["Cierre", "Proyecto final revisado"],
  ["Cupos", "Grupos pequeños"],
  ["Orden", "Cada taller es independiente"],
];

const semanasTipo = [
  ["Bases", "Fijo el vocabulario y las herramientas con ejercicios cortos."],
  ["Profundizar", "Llevamos esas bases a casos con más detalle y errores reales."],
  ["Integrar", "Unimos las piezas en una sola aplicación que funcione."],
  ["Proyecto final", "Cierro con un proyecto aplicado que reviso contigo."],
];


const Cursos = () => {
  useDocumentTitle("Cursos - David Ramirez");

  return (
    <div className="home-dark">
      <Header />

      <main className="talleres-page">
        <section className="tl-intro">
          <div className="tl-intro-top">
            <div className="tl-intro-text">
              <p className="tl-label">Talleres · David Ramirez</p>
              <h1>Crear software en la era de la IA</h1>
              <p className="tl-subtitulo">Talleres intensivos de 4 semanas</p>
              <p>
                Cada taller dura cuatro semanas y se trabaja sobre código desde
                la primera sesión. Hay una entrega cada semana, así que siempre
                sabes qué llevas hecho, y al final armamos un proyecto aplicado
                que reviso contigo. Los talleres son independientes: puedes tomar
                solo el que necesitas, sin haber hecho ningún otro antes.
              </p>
            </div>
            <dl className="tl-formato">
              {formato.map(([k, v]) => (
                <div key={k} className="tl-formato-row">
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ol className="tl-semanas-tipo">
            {semanasTipo.map(([t, d], i) => (
              <li key={t}>
                <span className="tl-mono">Semana {i + 1}</span>
                <strong>{t}</strong>
                <span>{d}</span>
              </li>
            ))}
          </ol>
        </section>

        <CursosLista conFiltro />

        <section id="contacto" className="tl-callback">
          <h2>¿Quieres que te contacte?</h2>
          <p>
            Déjame tu nombre y el curso que te interesa y te escribo para
            contarte fechas, horarios y precio. Los primeros grupos son piloto,
            con cupo reducido y precio de lanzamiento.
          </p>
          <CallbackForm />
          <a
            className="tl-link tl-callback-link"
            href="https://www.linkedin.com/in/david-murillo-7bab9067/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver mi perfil en LinkedIn
          </a>
        </section>

        <Instructor />
      </main>

      <FloatingWhatsApp
        zIndex="1"
        phone="+573232805247"
        popupMessage="Hola, quiero información sobre los talleres"
        accountName="David Ramirez"
      />

      <Footer />
    </div>
  );
};

export default Cursos;
