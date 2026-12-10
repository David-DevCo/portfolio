import React, { useState, useEffect, useRef, useCallback } from 'react';

export const experiencias = [
  {
    title: 'Flutter Developer · Coordinador de desarrollo',
    company: 'PentagranM',
    img: null,
    link: 'https://pentagranm.com/',
    description: 'Apps móviles en Flutter y arquitectura de streaming en Google Cloud (GCP).'
  },
  { 
    title: 'Software Engineer', 
    company: 'Karrot', 
    img: '1',
    link: 'https://www.adventiscg.com/adventis-newsletter',
    description: 'Desarrollo de plataformas de delivery y logística.'
  },
  { 
    title: 'Full Stack Developer', 
    company: 'Adventis', 
    img: '2',
    link: 'https://www.adventiscg.com/adventis-newsletter',
    description: 'Sistemas de gestión empresarial y newsletters.'
  },
  { 
    title: 'Full Stack Developer', 
    company: 'DANE', 
    img: '3',
    link: 'http://gdpdane.iyata.net/login',
    description: 'Sistema de gestión de datos nacionales.'
  },
  { 
    title: 'Senior Developer', 
    company: 'Doctor Aki', 
    img: '4',
    link: 'https://www.doctoraki.com/',
    description: 'Plataforma de salud digital.'
  },
  { 
    title: 'Lead Team', 
    company: 'Cien Cuadras', 
    img: '5',
    link: 'https://www.ciencuadras.com/',
    description: 'Plataforma de bienes raíces e inmuebles.'
  },
  { 
    title: 'Infraestructura AWS', 
    company: 'Refinancia', 
    img: '6',
    link: 'https://sucursalvirtual.refinancia.co/',
    description: 'Arquitectura cloud y despliegue de servicios.'
  },
  { 
    title: 'Senior Developer', 
    company: 'Ipm-X', 
    img: '7',
    link: 'https://ipm-x.com/',
    description: 'Liderazgo técnico y desarrollo de producto.'
  },
  { 
    title: 'Full Stack Developer', 
    company: 'Comfy', 
    img: '8',
    link: 'https://comfy.com.co',
    description: 'Plataforma de comercio electrónico.'
  },
  { 
    title: 'Senior Developer', 
    company: 'SmartQuick', 
    img: '9',
    link: 'https://enterprise.smartquick.com.co/login',
    description: 'Sistema empresarial de gestión y logística.'
  },
];

export default function ExperienciasCarrusel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef(null);

  const tarjetasVisibles = 3;
  const maxIndex = experiencias.length - tarjetasVisibles;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex >= maxIndex ? 0 : prevIndex + 1));
  }, [maxIndex]);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? maxIndex : prevIndex - 1));
  };

  useEffect(() => {
    if (!isPaused) {
      timeoutRef.current = setTimeout(nextSlide, 4000);
    }
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [currentIndex, isPaused, nextSlide]);

  return (
    <div className="experiences-carousel-section">
      <div className="container">
        
        <div className="carousel-header">
          <span className="badge-tech">Portafolio</span>
          <h2>Proyectos y Experiencia</h2>
          <p>Una muestra de las plataformas reales que he diseñado y desplegado en producción.</p>
        </div>

        <div 
          className="carousel-container"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <button className="carousel-arrow left" onClick={prevSlide}>
            &#10094;
          </button>

          <div className="carousel-window">
            <div 
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * (100 / tarjetasVisibles)}%)`
              }}
            >
              {experiencias.map((exp, index) => (
                <div 
                  className="carousel-card-wrapper" 
                  style={{ width: `${100 / tarjetasVisibles}%` }}
                  key={index}
                >
                  <a 
                    href={exp.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="experience-card"
                  >
                    <div className="card-image-box">
                      {exp.img ? (
                        <picture>
                          <source srcSet={`/img/portafolio/${exp.img}.webp`} type="image/webp" />
                          <img 
                            src={`/img/portafolio/${exp.img}.jpg`} 
                            alt={exp.company}
                            className="portfolio-img"
                            width="440"
                            height="600"
                            loading="lazy"
                            decoding="async"
                          />
                        </picture>
                      ) : (
                        <div className="portfolio-img portfolio-img-texto" aria-hidden="true">
                          {exp.company}
                        </div>
                      )}
                      <span className="tech-badge-overlay">{exp.company}</span>
                    </div>
                    <div className="card-info">
                      <h3>{exp.title}</h3>
                      <p>{exp.description}</p>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>

          <button className="carousel-arrow right" onClick={nextSlide}>
            &#10095;
          </button>
        </div>

        <div className="carousel-dots">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              className={`dot ${currentIndex === idx ? 'active' : ''}`}
              onClick={() => setCurrentIndex(idx)}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
