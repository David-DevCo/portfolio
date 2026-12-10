import React, { useEffect, useState } from "react";
import { getDolarhoy } from "../../services/dolar";

const About = () => {
  const [serviceDolar, setServiceDolar] = useState();

  useEffect(() => {
    getDolarhoy().then((res) => {
      setServiceDolar(res);
    });
  }, []);

  return (
    <div className="about-dark-section">
      <div className="container">
        <div className="row align-items-center justify-content-center g-5">
          {/* Image Column */}
          <div
            className="col-lg-5"
            data-aos="fade-right"
            data-aos-duration="1200"
          >
            <div className="about-image-container">
              <div className="about-image-wrapper">
                <picture>
                  <source srcSet="img/about/me_2026.webp" type="image/webp" />
                  <img
                    src="img/about/me_2026.jpeg"
                    alt="David Murillo, desarrollador de software"
                    className="about-image"
                    width="800"
                    height="1067"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <div className="about-image-overlay"></div>
              </div>
              {/* Floating badge */}
              <div className="about-experience-badge">
                <span className="experience-number">10+</span>
                <span className="experience-text">años de experiencia</span>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div
            className="col-lg-7"
            data-aos="fade-left"
            data-aos-duration="1200"
            data-aos-delay="100"
          >
            <div className="about-content">
              {/* Header */}
              <div className="about-header">
                <span className="about-badge">
                  <span className="badge-dot"></span>
                  Sobre mí
                </span>
                <h1 className="about-title">
                  <span className="gradient-text">Desarrollador de software senior</span>
                  <br />
                  y educador tecnológico
                </h1>
                <p className="about-subtitle">
                  <span className="color-theme">@CODEJAR</span> • Villavicencio, Colombia
                </p>
              </div>

              {/* Description */}
              <div className="about-description">
                <p className="about-quote">
                  "Learning, By doing."
                </p>
                <p className="about-text">
                  La tecnología tiene el poder de mejorar la vida de todos.
                  Me apasiona formar a la próxima generación de desarrolladores
                  con un aprendizaje práctico, haciendo desde el primer día.
                </p>
              </div>

              {/* Info Grid */}
              <div className="about-info-grid">
                <div className="info-item">
                  <span className="info-label">Experiencia</span>
                  <span className="info-value">10+ años</span>
                </div>
                <div className="info-item">
                  <span className="info-label">País</span>
                  <span className="info-value">Colombia</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Ciudad</span>
                  <span className="info-value">Villavicencio</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Correo</span>
                  <span className="info-value">cmurillo_23@hotmail.com</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Teléfono</span>
                  <span className="info-value">323 280 52 47</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Dólar hoy</span>
                  <span className="info-value">{serviceDolar || "Cargando..."}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="about-actions">
                <a
                  className="btn btn-primary-green"
                  target="_blank"
                  rel="noreferrer"
                  href="/cv/david_cv.pdf"
                  download="David_Murillo_CV.pdf"
                >
                  <i className="fa fa-download"></i>
                  Descargar CV
                </a>
                <a
                  className="btn btn-secondary-green"
                  target="_blank"
                  rel="noreferrer"
                  href="https://www.youtube.com/channel/UCz7eedmxjkdv-FL9H0mFr8Q"
                >
                  <i className="fa fa-youtube-play"></i>
                  Canal de YouTube
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
