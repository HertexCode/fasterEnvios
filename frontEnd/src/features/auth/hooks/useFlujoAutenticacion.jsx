import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const useFlujoAutenticacion = (tipoCuenta) => {
  const ubicacion = useLocation();
  const navegar = useNavigate();
  const esRegistro = ubicacion.pathname.endsWith("/register");
  const rutaLogin = tipoCuenta === "cliente" ? "/login" : "/repartidor/login";
  const rutaRegistro = tipoCuenta === "cliente" ? "/register" : "/repartidor/register";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [ubicacion.pathname]);

  const cambiarVista = (mostrarRegistro) => navegar(mostrarRegistro ? rutaRegistro : rutaLogin);

  return { esRegistro, cambiarVista };
};

export default useFlujoAutenticacion;
