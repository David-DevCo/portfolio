import React from "react";
import { VideoTag } from "react-video-tag";
import { Link } from 'react-router-dom';
import BloquesDeco from "../BloquesDeco";
import { talleresActivos, fechasVigentes } from '../../data/talleres';

const proximo = talleresActivos.find(fechasVigentes);

const Slider = () => {
  return (
    <section
      id="home"
      className="hero-video-section"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL + "img/banner/bg-2.jpg"})`,
      }}
    >
      <div className="video-background">
        <VideoTag
          autoPlay={`${true}`}
          muted={`${true}`}
          playsInline={`${true}`}
          loop={`${true}`}
          src={`${"/videos/dynamo-720.mp4"}`}
          poster={`${"/videos/dynamo-poster.jpg"}`}
        />
      </div>

      <BloquesDeco />

      <div className="hero-video-content" data-aos="fade-up">
        <span className="badge-tech">
          <span className="dot-pulse"></span>
          Aprender haciendo
        </span>
        
        <p className="hero-saludo">
          Soy <span className="name-highlight">David</span>
        </p>

        <h1>Cursos de programación y desarrollo de software en Villavicencio</h1>
        
        <h2>Crear software en la era de la IA</h2>
        
        <p>
          Talleres de 4 semanas para construir y operar por tu cuenta: Web Full Stack con JavaScript y Apps Móviles MVP con Flutter y Firebase. Bases reales + IA donde suma.
        </p>

        {proximo ? (
          <Link to={`/cursos/${proximo.id}`} className="hero-proximo">
            Primer taller: <strong>{proximo.tituloCorto || proximo.titulo}</strong> · {proximo.fechas.texto}{proximo.lugar ? ` · ${proximo.lugar}` : ""} →
          </Link>
        ) : (
          <Link to="/cursos" className="hero-proximo">
            Pre-inscripciones abiertas · Web Full Stack y Apps MVP · Mañana o noche →
          </Link>
        )}

        <div className="hero-actions-video">
          <Link to="/cursos" className="btn-primary-green">Ver cursos</Link>
          <Link to="/cursos#contacto" className="btn-secondary-green-transparent">Pedir información</Link>
        </div>
      </div>
    </section>
  );
};

export default Slider;
