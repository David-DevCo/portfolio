import BloquesDeco from "../../components/BloquesDeco";
import React from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/FooterAnimation";
import useSeo from "../../components/useSeo";
import { seoCursos } from "../../data/seo";
import { FloatingWhatsApp } from "react-floating-whatsapp-button";
import "react-floating-whatsapp-button/dist/index.css";
import { horariosDisponibles } from "../../data/talleres";
import CursosLista from "../../components/talleres/CursosLista";
import CallbackForm from "../../components/talleres/CallbackForm";
import Instructor from "../../components/talleres/Instructor";
import Faq from "../../components/Faq";
import { faqCursos } from "../../data/faq";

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
  useSeo(seoCursos);

  return (
    <div className="home-dark">
      <Header />

      <main className="talleres-page">
        <BloquesDeco className="bloques-deco--margen" />
        <section className="tl-intro">
          <div className="tl-intro-top">
            <div className="tl-intro-text">
              <p className="tl-label">Talleres · David Murillo</p>
              <h1>Construye y opera como una One Person Company</h1>
              <p className="tl-subtitulo">
                Bases sólidas + práctica real + IA donde suma · 4 semanas · 80 horas
              </p>
              <p>
                No necesitas 5 años de universidad ni un equipo de 10 personas
                para construir tus propias herramientas. Los 2 talleres son
                independientes y se conectan: primero la web, después tu MVP
                móvil. Hay una entrega cada semana y al final armas un proyecto
                que reviso contigo.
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
          <p className="tl-label">Jornadas · sujetas a cupo</p>
          <dl className="tl-formato">
            {horariosDisponibles.map((h) => (
              <div key={h.id} className="tl-formato-row">
                <dt>{h.titulo}</dt>
                <dd>
                  {h.horario} · {h.intensidad}
                </dd>
              </div>
            ))}
          </dl>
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

        <Faq preguntas={faqCursos} />

        <Instructor />
      </main>

      <FloatingWhatsApp
        zIndex="1"
        phone="+573232805247"
        popupMessage="Hola, quiero información sobre los talleres"
        accountName="David Murillo"
      />

      <Footer />
    </div>
  );
};

export default Cursos;
