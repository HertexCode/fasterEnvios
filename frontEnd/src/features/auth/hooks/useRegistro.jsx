import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registrarUsuario } from "../api/autenticacion.js";
import useAuth from "./useAuth.jsx";

const useRegistro = ({ rol = "CLIENT", rutaDespuesDeRegistro = rol === "REPARTIDOR" ? "/repartidor/login" : "/" } = {}) => {
  const navegar = useNavigate();
  const { guardarAuth } = useAuth();
  const [usuario, guardarUsuario] = useState({
    name: "", lastName: "", city: "", phoneNumber: "", identityDocument: "",
    cedulaConfirmation: "", email: "", emailConfirmation: "", password: "", passwordConfirmation: "",
  });
  const [alerta, guardarAlerta] = useState(null);
  const [cargando, guardarCargando] = useState(false);
  const [exitoso, guardarExitoso] = useState(false);

  const cambiarUsuario = (evento) => {
    guardarUsuario((actual) => ({ ...actual, [evento.target.name]: evento.target.value }));
  };

  const registrar = async (evento) => {
    evento.preventDefault();
    const { name, lastName, city, phoneNumber, identityDocument, email, password,
      passwordConfirmation, cedulaConfirmation, emailConfirmation } = usuario;
    if ([name, lastName, city, phoneNumber, identityDocument, email, password].some((valor) => !valor.trim())) {
      guardarAlerta("Todos los campos son obligatorios");
      return;
    }
    if (password.length < 6) return guardarAlerta("La contraseña debe tener al menos 6 caracteres");
    if (password !== passwordConfirmation) return guardarAlerta("Las contraseñas no coinciden");
    if (email !== emailConfirmation) return guardarAlerta("Los correos no coinciden");
    if (identityDocument !== cedulaConfirmation) return guardarAlerta("Las cédulas no coinciden");

    guardarAlerta(null);
    guardarCargando(true);
    try {
      const data = await registrarUsuario(usuario, rol);
      if (data.userResponse) guardarAuth(data.userResponse);
      guardarExitoso("Registro exitoso");
      navegar(rutaDespuesDeRegistro);
    } catch (error) {
      guardarAlerta(error.response?.data?.msg || error.response?.data?.message || "Hubo un error al registrarse");
    } finally {
      guardarCargando(false);
    }
  };

  return { usuario, alerta, cargando, exitoso, cambiarUsuario, registrar };
};

export default useRegistro;
