import React from "react";
import { VideoTag } from "react-video-tag";
import { Link } from 'react-router-dom';
import { talleres, fechasVigentes } from '../../data/talleres';

const proximo = talleres.find(fechasVigentes);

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
          src={`${"videos/dynamo.mp4"}`}
          poster={`${"img/bg-2.jpg"}`}
        />
      </div>

      <div className="hero-video-content" data-aos="fade-up">
        <span className="badge-tech">
          <span className="dot-pulse"></span>
          Aprender haciendo
        </span>
        
        <h1>
          Soy <span className="name-highlight">David</span>
        </h1>
        
        <h2>Crear software en la era de la IA</h2>
        
        <p>
          Talleres intensivos de 4 semanas, independientes entre sí: apps móviles con Flutter y agentes de IA, web, nube con AWS y GCP, datos, ciberseguridad, bases de datos y más.
        </p>

        {proximo && (
          <Link to={`/cursos/${proximo.id}`} className="hero-proximo">
            Primer taller: <strong>{proximo.tituloCorto || proximo.titulo}</strong> · {proximo.fechas.texto}{proximo.lugar ? ` · ${proximo.lugar}` : ""} →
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
