import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useAuth from "../features/auth/hooks/useAuth.jsx";

const useEncabezadoCliente = () => {
  const [menuAbierto, guardarMenuAbierto] = useState(false);
  const [menuMovilAbierto, guardarMenuMovilAbierto] = useState(false);
  const [guia, guardarGuia] = useState("");
  const ubicacion = useLocation();
  const navegar = useNavigate();
  const { auth, guardarAuth } = useAuth();

  const rastrearGuia = (evento) => {
    evento.preventDefault();
    if (!guia.trim()) return;
    navegar(`/rastrear?guia=${encodeURIComponent(guia.trim())}`);
    guardarGuia("");
  };
  const cerrarSesion = () => {
    localStorage.removeItem("token");
    guardarAuth({});
    navegar("/home");
  };
  const esRutaActiva = (ruta) => ubicacion.pathname === ruta;

  return {
    auth, menuAbierto, menuMovilAbierto, guia, esRutaActiva, rastrearGuia, cerrarSesion,
    alternarMenu: () => guardarMenuAbierto((actual) => !actual),
    alternarMenuMovil: () => guardarMenuMovilAbierto((actual) => !actual),
    cambiarGuia: (valor) => guardarGuia(valor),
    cerrarMenu: () => guardarMenuAbierto(false),
    cerrarMenuMovil: () => guardarMenuMovilAbierto(false),
  };
};

export default useEncabezadoCliente;
