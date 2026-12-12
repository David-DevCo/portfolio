import BloquesDeco from "../../components/BloquesDeco";
import React from "react";
import { Link } from "react-router-dom";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/FooterAnimation";
import useSeo from "../../components/useSeo";
import { seoServicios } from "../../data/seo";
import { FloatingWhatsApp } from "react-floating-whatsapp-button";
import "react-floating-whatsapp-button/dist/index.css";
import ListaExperiencias from "../../components/talleres/ListaExperiencias";
import CotizacionForm from "../../components/servicios/CotizacionForm";
import { servicios, proceso } from "../../data/servicios";
import Faq from "../../components/Faq";
import { faqServicios } from "../../data/faq";

const datos = [
  ["Ubicación", "Villavicencio, Meta"],
  ["Cobertura", "Presencial en Villavicencio, remoto en toda Colombia"],
  ["Experiencia", "10+ años en proyectos en producción"],
  ["Contacto", "WhatsApp 323 280 52 47"],
];

const Servicios = () => {
  useSeo(seoServicios);

  return (
    <div className="home-dark">
      <Header />

      <main className="talleres-page">
        <BloquesDeco className="bloques-deco--margen" />
        <section className="tl-intro">
          <div className="tl-intro-top">
            <div className="tl-intro-text">
              <p className="tl-label">CodeJar · Villavicencio, Meta</p>
              <h1>Desarrollo de software a la medida en Villavicencio</h1>
              <p>
                Diseñamos y construimos software para empresas de Villavicencio
                y del resto de Colombia. Hablas directamente con quien escribe
                el código, sin intermediarios, y si te queda cómodo nos reunimos
                en persona en Villavicencio.
              </p>
            </div>
            <dl className="tl-formato">
              {datos.map(([k, v]) => (
                <div key={k} className="tl-formato-row">
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="tl-catalogo">
          <div className="tl-ruta">
            <header className="tl-ruta-head">
              <h2>Qué hacemos</h2>
            </header>
            {servicios.map((s) => {
              const Icono = s.icono;
              return (
                <Link key={s.id} to={`/servicios/${s.slug}`} className="tl-fila">
                  <span className="tl-icono" aria-hidden="true">
                    <Icono />
                  </span>
                  <span className="tl-head-text">
                    <span className="tl-titulo">{s.titulo}</span>
                    <span className="tl-enfoque">{s.descripcion}</span>
                    <span className="tl-stack">{s.ejemplos.join(", ")}</span>
                  </span>
                  <span className="tl-ver">Ver servicio →</span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="tl-proceso">
          <div className="tl-ruta-head">
            <h2>Cómo trabajamos</h2>
          </div>
          <ol className="tl-semanas-tipo">
            {proceso.map((p, i) => (
              <li key={p.titulo}>
                <span className="tl-mono">Paso {i + 1}</span>
                <strong>{p.titulo}</strong>
                <span>{p.texto}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="tl-proyectos">
          <div className="tl-ruta-head">
            <h2>Experiencia detrás de CodeJar</h2>
          </div>
          <p className="tl-proyectos-intro">
            CodeJar lo dirige David Murillo, desarrollador de software senior.
            Estas son empresas y plataformas en las que ha trabajado y que hoy
            funcionan en producción.
          </p>
          <ListaExperiencias />
        </section>

        <Faq preguntas={faqServicios} />

        <section id="cotizar" className="tl-callback">
          <h2>Cuéntanos tu proyecto</h2>
          <p>
            Escríbenos qué necesitas resolver y te respondemos por WhatsApp
            para acordar una reunión.
          </p>
          <CotizacionForm />
          <Link className="tl-link tl-callback-link" to="/cursos">
            ¿Tu equipo necesita aprender a hacerlo? También damos talleres de 4
            semanas →
          </Link>
        </section>
      </main>

      <FloatingWhatsApp
        zIndex="1"
        phone="+573232805247"
        popupMessage="Hola, quiero cotizar un proyecto de software"
        accountName="David Murillo"
      />

      <Footer />
    </div>
  );
};

export default Servicios;
