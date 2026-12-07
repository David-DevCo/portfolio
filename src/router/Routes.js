import React from "react";
import CursoDetalle from "../views/all-home-version/CursoDetalle";
import Cursos from "../views/all-home-version/Cursos";
import Inicio from "../views/all-home-version/Inicio";
import Planes from "../views/all-home-version/Planes";
import Servicios from "../views/all-home-version/Servicios";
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
          <Redirect from="/cursos/agentes-ia" to="/cursos/flutter-agentes-ia" />
          <Route path="/cursos/:id" component={CursoDetalle} />
          <Route exact path="/cursos" component={Cursos} />
          <Route path="/servicios" component={Servicios} />
          <Route path="/planes" component={Planes} />
          <Redirect from="/front-end" to="/cursos/web-js" />
          <Redirect from="/back-end" to="/cursos/web-js" />
          <Redirect from="/bases-de-datos" to="/cursos/bases-de-datos" />
          <Redirect from="/apps" to="/cursos/flutter" />
          <Redirect from="/arquitectura-de-software" to="/cursos/poo" />
          <Redirect from="/como-crear-proyecto-web" to="/cursos" />
          <Route component={NotFound} />
        </Switch>
      </Router>
    </>
  );
};

export default Routes;
