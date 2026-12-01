import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Layouts
import ClientLayout from "../layouts/ClientLayout.jsx";
import DashboardLayout from "../features/dashboard/layouts/DashboardLayout.jsx";

// Public Pages
import HomePage from "../features/home/pages/HomePage.jsx";
import NosotrosPage from "../pages/NosotrosPage.jsx";
import ContactoPage from "../pages/ContactoPage.jsx";
import ServiciosPage from "../pages/ServiciosPage.jsx";
import CotizadorPage from "../features/shipments/pages/CotizadorPage.jsx";
import RastrearGuiaPage from "../features/shipments/pages/RastrearGuiaPage.jsx";

// Auth Pages
import LoginAliadoPage from "../features/auth/pages/LoginAliadoPage.jsx";
import FlujoAutenticacionPage from "../features/auth/pages/FlujoAutenticacionPage.jsx";
import PaginaInicioRepartidor from "../features/repartidor/pages/HomeRepartidorPage.jsx";

// Protected Dashboard
import DashboardAliadoPage from "../features/dashboard/pages/DashboardAliadoPage.jsx";
import ProtectedRoute from "../features/auth/routes/ProtectedRoute.jsx";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Client Facing Public Layout */}
      <Route element={<ClientLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/nosotros" element={<NosotrosPage />} />
        <Route path="/contacto" element={<ContactoPage />} />
        <Route path="/servicios" element={<ServiciosPage />} />
        <Route path="/cotizador" element={<CotizadorPage />} />
        <Route path="/rastrear" element={<RastrearGuiaPage />} />
      </Route>

      {/* Auth Pages */}
      <Route path="/repartidor" element={<PaginaInicioRepartidor />} />
      <Route path="/login" element={<FlujoAutenticacionPage />} />
      <Route path="/aliado/login" element={<LoginAliadoPage />} />
      <Route path="/register" element={<FlujoAutenticacionPage />} />
      <Route path="/repartidor/login" element={<FlujoAutenticacionPage tipoCuenta="repartidor" rol="REPARTIDOR" />} />
      <Route path="/repartidor/register" element={<FlujoAutenticacionPage tipoCuenta="repartidor" rol="REPARTIDOR" />} />

      {/* Dashboard Routes (Protected) */}
      <Route element={<ProtectedRoute rolesPermitidos={["ALIADO"]} rutaLogin="/aliado/login" />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard-aliado" element={<DashboardAliadoPage />} />
        </Route>
      </Route>

      {/* Catch-all Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
