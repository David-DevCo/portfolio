import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY >= 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`header-dark ${isScrolled ? "scrolled" : ""}`}>
      <nav className="header-nav">
        <div className="header-container">
          {/* Brand */}
          <NavLink to="/" className="header-brand" onClick={closeMenu}>
            <span className="brand-symbol">&lt;</span>
            <span className="brand-text">CodeJar</span>
            <span className="brand-symbol">/&gt;</span>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="header-menu-desktop">
            <NavLink exact to="/" className="header-nav-link" activeClassName="active">
              Inicio
            </NavLink>
            <NavLink to="/cursos" className="header-nav-link nav-cursos" activeClassName="active">
              Cursos
            </NavLink>
            <NavLink to="/servicios" className="header-nav-link" activeClassName="active">
              Servicios
            </NavLink>
            <a href="/#about" className="header-nav-link">
              Sobre mí
            </a>
            <a href="/#work" className="header-nav-link">
              Experiencia
            </a>
            <a href="/#services" className="header-nav-link">
              Habilidades
            </a>
            <a
              href="https://www.linkedin.com/in/david-murillo-7bab9067/"
              target="_blank"
              rel="noreferrer"
              className="header-nav-link"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/David-DevCo"
              target="_blank"
              rel="noreferrer"
              className="header-nav-link"
            >
              GitHub
            </a>
          </div>

          {/* CTA Button */}
          <div className="header-cta">
            <a
              href="/cv/david_cv.pdf"
              download="David_Ramirez_CV.pdf"
              className="header-btn-download"
            >
              <i className="fa fa-download"></i>
              Descargar CV
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className={`header-toggler ${isOpen ? "active" : ""}`}
            onClick={toggleMenu}
            aria-label="Abrir menú"
          >
            <span className="toggler-line"></span>
            <span className="toggler-line"></span>
            <span className="toggler-line"></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`header-mobile-menu ${isOpen ? "open" : ""}`}>
          <div className="mobile-menu-content">
            <NavLink exact to="/" className="mobile-nav-link" activeClassName="active" onClick={closeMenu}>
              Inicio
            </NavLink>
            <NavLink to="/cursos" className="mobile-nav-link nav-cursos" activeClassName="active" onClick={closeMenu}>
              Cursos
            </NavLink>
            <NavLink to="/servicios" className="mobile-nav-link" activeClassName="active" onClick={closeMenu}>
              Servicios
            </NavLink>
            <a href="/#about" className="mobile-nav-link" onClick={closeMenu}>
              Sobre mí
            </a>
            <a href="/#work" className="mobile-nav-link" onClick={closeMenu}>
              Experiencia
            </a>
            <a href="/#services" className="mobile-nav-link" onClick={closeMenu}>
              Habilidades
            </a>
            <div className="mobile-menu-divider"></div>
            <a
              href="https://www.linkedin.com/in/david-murillo-7bab9067/"
              target="_blank"
              rel="noreferrer"
              className="mobile-nav-link"
              onClick={closeMenu}
            >
              LinkedIn
              <i className="fa fa-external-link"></i>
            </a>
            <a
              href="https://github.com/David-DevCo"
              target="_blank"
              rel="noreferrer"
              className="mobile-nav-link"
              onClick={closeMenu}
            >
              GitHub
              <i className="fa fa-external-link"></i>
            </a>
            <div className="mobile-menu-divider"></div>
            <a
              href="/cv/david_cv.pdf"
              download="David_Ramirez_CV.pdf"
              className="mobile-btn-download"
              onClick={closeMenu}
            >
              <i className="fa fa-download"></i>
              Descargar CV
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
