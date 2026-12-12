import React from "react";
import CursoDetalle from "../views/all-home-version/CursoDetalle";
import CursoBrochure from "../views/all-home-version/CursoBrochure";
import Cursos from "../views/all-home-version/Cursos";
import Inicio from "../views/all-home-version/Inicio";
import Planes from "../views/all-home-version/Planes";
import Servicios from "../views/all-home-version/Servicios";
import ServicioDetalle from "../views/all-home-version/ServicioDetalle";
import Blog from "../views/blog/Blog";
import Articulo from "../views/blog/Articulo";
import NotFound from "../views/NotFound";
import { BrowserRouter as Router, Redirect, Route, Switch } from "react-router-dom";
import ScrollTopBehaviour from "../components/ScrollTopBehaviour";

const Routes = () => {
  return (
    <>
      <Router>
        <ScrollTopBehaviour />
        <Switch>
          <Route exact path="/" component={Inicio} />
          <Redirect exact from="/cursos/flutter-agentes-ia" to="/cursos/flutter-firebase-mvp" />
          <Redirect exact from="/cursos/agentes-ia" to="/cursos/flutter-firebase-mvp" />
          <Redirect exact from="/cursos/flutter" to="/cursos/flutter-firebase-mvp" />
          <Redirect exact from="/cursos/web-js" to="/cursos/fullstack-js" />
          <Route exact path="/cursos/:id/brochure" component={CursoBrochure} />
          <Route path="/cursos/:id" component={CursoDetalle} />
          <Route exact path="/cursos" component={Cursos} />
          <Route exact path="/servicios" component={Servicios} />
          <Route path="/servicios/:slug" component={ServicioDetalle} />
          <Route exact path="/blog" component={Blog} />
          <Route path="/blog/:slug" component={Articulo} />
          <Route path="/planes" component={Planes} />
          <Redirect from="/front-end" to="/cursos/fullstack-js" />
          <Redirect from="/back-end" to="/cursos/fullstack-js" />
          <Redirect from="/bases-de-datos" to="/cursos" />
          <Redirect from="/apps" to="/cursos/flutter-firebase-mvp" />
          <Redirect from="/arquitectura-de-software" to="/cursos" />
          <Redirect from="/como-crear-proyecto-web" to="/cursos" />
          <Route component={NotFound} />
        </Switch>
      </Router>
    </>
  );
};

export default Routes;
