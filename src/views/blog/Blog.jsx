import BloquesDeco from "../../components/BloquesDeco";
import React from "react";
import { Link } from "react-router-dom";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/FooterAnimation";
import useSeo from "../../components/useSeo";
import { seoBlog } from "../../data/seo";
import { articulos } from "../../data/blog";

export const fechaLegible = (f) =>
  new Date(f + "T12:00:00").toLocaleDateString("es-CO", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const Blog = () => {
  useSeo(seoBlog);

  return (
    <div className="home-dark">
      <Header />

      <main className="talleres-page">
        <BloquesDeco className="bloques-deco--margen" />
        <section className="tl-intro">
          <div className="tl-intro-text">
            <p className="tl-label">CodeJar · Blog</p>
            <h1>Blog de desarrollo de software y programación</h1>
            <p>
              Guías y artículos sobre desarrollo de software a la medida,
              automatización con IA y cómo aprender programación, escritos
              desde Villavicencio para Colombia.
            </p>
          </div>
        </section>

        <section className="tl-catalogo">
          <div className="tl-ruta">
            <header className="tl-ruta-head">
              <h2>Artículos</h2>
            </header>
            {articulos.map((a) => (
              <Link key={a.slug} to={`/blog/${a.slug}`} className="tl-fila">
                <span className="tl-head-text">
                  <span className="tl-titulo">{a.titulo}</span>
                  <time className="tl-fecha tl-mono" dateTime={a.fecha}>
                    {fechaLegible(a.fecha)}
                  </time>
                  <span className="tl-enfoque">{a.descripcion}</span>
                </span>
                <span className="tl-ver">Leer artículo →</span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
