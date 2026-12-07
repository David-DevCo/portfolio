import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/footer/Footer";
import useSeo from "../components/useSeo";

const NotFound = () => {
  useSeo({ titulo: "Página no encontrada | CodeJar", ruta: "/", noindex: true });
  return (
    <>
      <section className="error-page-wrapper">
        <div className="container">
          <div className="row justify-content-center full-screen align-items-center">
            <div className="col-lg-8 text-center">
              <div className="inner">
                <h1 className="display-3 white-color m-15px-b">
                  404
                </h1>
                <p className="h4">
                  La página que buscas no existe o cambió de dirección.
                </p>
                <div className="m-30px-tb">
                  <img src="img/404-page.svg" alt="Página no encontrada" />
                </div>
                <div className="btn-bar mt-4">
                  <Link className="px-btn px-btn-theme" to="/cursos">
                    Ver cursos
                  </Link>{" "}
                  <Link className="px-btn px-btn-theme" to="/">
                    Volver al inicio
                  </Link>
                  {/* End purchase_button */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Error Page Wrapper */}

      {/* Footer */}
      <footer className="footer white">
        <div className="container">
          <Footer />
        </div>
      </footer>
      {/* End footer */}
    </>
  );
};

export default NotFound;
