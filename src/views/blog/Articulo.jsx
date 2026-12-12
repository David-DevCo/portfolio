import BloquesDeco from "../../components/BloquesDeco";
import React from "react";
import { Link, Redirect, useParams } from "react-router-dom";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/FooterAnimation";
import useSeo from "../../components/useSeo";
import { seoArticulo, seoBlog } from "../../data/seo";
import { articulos } from "../../data/blog";
import { fechaLegible } from "./Blog";

const Articulo = () => {
  const { slug } = useParams();
  const a = articulos.find((x) => x.slug === slug);
  useSeo(a ? seoArticulo(a) : seoBlog);

  if (!a) return <Redirect to="/blog" />;

  const otros = articulos.filter((x) => x.slug !== a.slug);

  return (
    <div className="home-dark">
      <Header />

      <main className="talleres-page">
        <BloquesDeco className="bloques-deco--margen" />
        <Link to="/blog" className="tl-volver tl-mono">
          ← Todos los artículos
        </Link>

        <article className="blog-texto">
          <header className="tl-detalle-head">
            <h1>{a.titulo}</h1>
            <p className="tl-label">
              <time dateTime={a.fecha}>{fechaLegible(a.fecha)}</time>
              {" · "}David Murillo
            </p>
          </header>
          <p className="tl-lead">{a.resumen}</p>
          {a.secciones.map((sec) => (
            <section key={sec.h2}>
              <h2>{sec.h2}</h2>
              {sec.parrafos.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
          {a.enlaces && a.enlaces.length > 0 && (
            <ul className="tl-requisitos">
              {a.enlaces.map((e) => (
                <li key={e.a}>
                  <Link className="tl-link" to={e.a}>
                    {e.texto}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </article>

        {otros.length > 0 && (
          <section className="tl-otros">
            <h2>Otros artículos</h2>
            <ul>
              {otros.map((x) => (
                <li key={x.slug}>
                  <Link to={`/blog/${x.slug}`}>{x.titulo}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Articulo;
