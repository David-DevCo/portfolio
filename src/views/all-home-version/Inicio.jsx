import React from "react";
import Header from "../../components/header/Header";
import Slider from "../../components/slider/SliderFourAnimation";
import About from "../../components/about/AboutDarkAnimation";
import Skills from "../../components/skills/SkillsAnimation";
import ExperienciasCarrusel from "../../components/portfolio/ExperienciasCarrusel";
import { Link } from "react-router-dom";
import { servicios } from "../../data/servicios";
import CursosLista from "../../components/talleres/CursosLista";
import Footer from "../../components/footer/FooterAnimation";
import useDocumentTitle from "../../components/useDocumentTitle";
import { FloatingWhatsApp } from "react-floating-whatsapp-button";
import "react-floating-whatsapp-button/dist/index.css";

const HomeFour = () => {
  useDocumentTitle("David Ramirez - @CodeJar");
  return (
    <div className="home-dark">
      <Header />

      {/* Hero Section */}
      <Slider />

      {/* Cursos */}
      <section id="cursos" className="talleres-page tl-home-cursos">
        <div className="tl-home-head">
          <div>
            <p className="tl-label">Cursos</p>
            <h2>Talleres de 4 semanas</h2>
          </div>
          <Link to="/cursos" className="tl-link">
            Ver todos y pedir información →
          </Link>
        </div>
        <CursosLista />
      </section>

      {/* Servicios */}
      <section id="servicios" className="talleres-page tl-home-cursos tl-home-servicios">
        <div className="tl-home-head">
          <div>
            <p className="tl-label">Empresa</p>
            <h2>Desarrollo de software a la medida en Villavicencio</h2>
          </div>
          <Link to="/servicios" className="tl-link">
            Ver servicios y cotizar →
          </Link>
        </div>
        <ul className="tl-servicios-grid">
          {servicios.map((s) => {
            const Icono = s.icono;
            return (
              <li key={s.id}>
                <span className="tl-icono" aria-hidden="true">
                  <Icono />
                </span>
                <span className="tl-titulo">{s.titulo}</span>
                <span className="tl-enfoque">{s.descripcion}</span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* About Me */}
      <section id="about">
        <About />
      </section>

      {/* Education + Experience + Skills */}
      <section id="services">
        <Skills />
      </section>

      {/* Experiencias Carousel */}
      <section id="work">
        <ExperienciasCarrusel />
      </section>

      {/* Floating WhatsApp */}
      <FloatingWhatsApp
        zIndex="1"
        phone="+573232805247"
        popupMessage="Hola! Como puedo ayudarte?"
        accountName="David Ramirez"
      />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomeFour;
