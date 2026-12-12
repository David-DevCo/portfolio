import BloquesDeco from "../../components/BloquesDeco";
import React from "react";
import { Link, Redirect, useParams } from "react-router-dom";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/FooterAnimation";
import useSeo from "../../components/useSeo";
import { seoServicio, seoServicios } from "../../data/seo";
import { FloatingWhatsApp } from "react-floating-whatsapp-button";
import "react-floating-whatsapp-button/dist/index.css";
import { servicios, proceso } from "../../data/servicios";
import Faq from "../../components/Faq";

const ServicioDetalle = () => {
  const { slug } = useParams();
  const s = servicios.find((x) => x.slug === slug);
  useSeo(s ? seoServicio(s) : seoServicios);

  if (!s) return <Redirect to="/servicios" />;

  const Icono = s.icono;
  const datos = [
    ["Cobertura", "Presencial en Villavicencio, remoto en toda Colombia"],
    ["Tecnologías", s.tecnologias.join(", ")],
    ["Contacto", "WhatsApp 323 280 52 47"],
  ];

  return (
    <div className="home-dark">
      <Header />

      <main className="talleres-page">
        <BloquesDeco className="bloques-deco--margen" />
        <Link to="/servicios" className="tl-volver tl-mono">
          ← Todos los servicios
        </Link>

        <header className="tl-detalle-head">
          <p className="tl-label">CodeJar · Villavicencio, Meta</p>
          <div className="tl-detalle-titulo">
            <span className="tl-icono tl-icono-lg" aria-hidden="true">
              <Icono />
            </span>
            <h1>{s.tituloSeo}</h1>
          </div>
          <p className="tl-lead">{s.resumen}</p>
          <dl className="tl-formato">
            {datos.map(([k, v]) => (
              <div key={k} className="tl-formato-row">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="tl-detalle-main">
          <h2>¿Para quién es?</h2>
          <ul className="tl-requisitos">
            {s.paraQuien.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <h2>Ejemplos</h2>
          <ul className="tl-requisitos">
            {s.ejemplos.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>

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

        <Faq preguntas={s.faq} />

        <section className="tl-callback">
          <h2>Cotiza tu proyecto</h2>
          <p>
            Cuéntanos qué necesitas resolver y te respondemos por WhatsApp para
            acordar una reunión.
          </p>
          <Link className="tl-link tl-callback-link" to="/servicios#cotizar">
            Ir al formulario de cotización →
          </Link>
        </section>

        <section className="tl-otros">
          <h2>Otros servicios</h2>
          <ul>
            {servicios
              .filter((x) => x.slug !== s.slug)
              .map((x) => (
                <li key={x.slug}>
                  <Link to={`/servicios/${x.slug}`}>{x.titulo}</Link>
                </li>
              ))}
          </ul>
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

export default ServicioDetalle;
