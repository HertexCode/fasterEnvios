import { useEffect, useState } from "react";
import { obtenerPerfil } from "../api/autenticacion.js";

const useEstadoAutenticacion = () => {
  const [auth, guardarAuth] = useState({});
  const [cargando, guardarCargando] = useState(true);

  useEffect(() => {
    const verificarSesion = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        guardarCargando(false);
        return;
      }

      try {
        const data = await obtenerPerfil();
        guardarAuth(data);
      } catch {
        guardarAuth({});
      } finally {
        guardarCargando(false);
      }
    };

    verificarSesion();
  }, []);

  return { auth, guardarAuth, cargando };
};

export default useEstadoAutenticacion;
