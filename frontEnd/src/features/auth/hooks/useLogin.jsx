import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { iniciarSesion } from "../api/autenticacion.js";
import useAuth from "./useAuth.jsx";

const useLogin = ({ redirigirSiAutenticado = false, sincronizarUsuario = true, rolesPermitidos, rutaDespuesDeLogin = "/" } = {}) => {
  const navegar = useNavigate();
  const { auth, guardarAuth } = useAuth();
  const [usuario, guardarUsuario] = useState({ email: "", password: "" });
  const [alerta, guardarAlerta] = useState(null);
  const [cargando, guardarCargando] = useState(false);

  useEffect(() => {
    if (redirigirSiAutenticado && auth?.id && (!rolesPermitidos || rolesPermitidos.includes(auth.rol))) navegar(rutaDespuesDeLogin);
  }, [auth, navegar, redirigirSiAutenticado]);

  const cambiarUsuario = (evento) => {
    guardarUsuario((actual) => ({ ...actual, [evento.target.name]: evento.target.value }));
  };

  const iniciar = async (evento) => {
    evento.preventDefault();
    const { email, password } = usuario;
    if (!email.trim() || !password.trim()) {
      guardarAlerta("Todos los campos son obligatorios");
      return;
    }
    if (password.length < 6) {
      guardarAlerta("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    guardarAlerta(null);
    guardarCargando(true);
    try {
      const data = await iniciarSesion(usuario, rolesPermitidos);
      if (sincronizarUsuario) guardarAuth(data.user);
      navegar(rutaDespuesDeLogin);
    } catch (error) {
      guardarAlerta(error.esRolInvalido ? error.message : error.response?.data?.msg || error.response?.data?.message || "Hubo un error al iniciar sesión");
    } finally {
      guardarCargando(false);
    }
  };

  return {
    email: usuario.email,
    password: usuario.password,
    alerta,
    cargando,
    cambiarUsuario,
    iniciar,
  };
};

export default useLogin;
