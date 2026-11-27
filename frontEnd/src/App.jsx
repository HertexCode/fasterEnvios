import React from 'react'
import "./index.css";
import Inicio from "./features/paginaPublica/components/Inicio.jsx";
import Autenticacion from "./features/autenticacion/components/Autenticacion.jsx";
import AccesoAliado from "./features/autenticacion/components/AccesoAliado.jsx";
import PanelAliado from "./features/panelAliado/PanelAliado.jsx";
import RutaProtegida from "./features/autenticacion/components/ProtectedRoute.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ProveedorAutenticacion } from "./features/autenticacion/context/ProveedorAutenticacion.jsx";

function Aplicacion() {
  return (
  <Router>
    <ProveedorAutenticacion>
      <Routes>
        <Route exact path="/" element={<Inicio />} />
        <Route exact path="/home" element={<Inicio />} />
        <Route exact path="/login" element={<Autenticacion />} />
        <Route exact path="/login-aliado" element={<AccesoAliado />} />
        <Route exact path="/register" element={<Autenticacion />} />
        <Route element={<RutaProtegida />}>
          <Route  exact path="/dashboard-aliado" element={<PanelAliado />} />
        </Route>
      </Routes>
    </ProveedorAutenticacion>
    </Router>
  )
}

export default Aplicacion
