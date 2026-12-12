import React from "react";
import Header from "../../components/header/Header";
import Slider from "../../components/slider/SliderFourAnimation";
import About from "../../components/about/AboutDarkAnimation";
import Skills from "../../components/skills/SkillsAnimation";
import ExperienciasCarrusel from "../../components/portfolio/ExperienciasCarrusel";
import { Link } from "react-router-dom";
import { servicios } from "../../data/servicios";
import Footer from "../../components/footer/FooterAnimation";
import useSeo from "../../components/useSeo";
import { seoInicio } from "../../data/seo";
import { FloatingWhatsApp } from "react-floating-whatsapp-button";
import "react-floating-whatsapp-button/dist/index.css";

const HomeFour = () => {
  useSeo(seoInicio);
  return (
    <div className="home-dark">
      <Header />

      {/* Hero Section */}
      <Slider />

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
                <Link to={`/servicios/${s.slug}`}>
                  <span className="tl-icono" aria-hidden="true">
                    <Icono />
                  </span>
                  <span className="tl-titulo">{s.titulo}</span>
                  <span className="tl-enfoque">{s.descripcion}</span>
                </Link>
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
        accountName="David Murillo"
      />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomeFour;
