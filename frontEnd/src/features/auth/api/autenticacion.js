import clienteAxios from "../../../api/clienteAxios.js";
import configurarToken from "./token.js";

export const iniciarSesion = async (usuario, rolesPermitidos) => {
  localStorage.removeItem("token");
  configurarToken(null);
  const { data } = await clienteAxios.post("/auth/login", usuario);
  if (rolesPermitidos && !rolesPermitidos.includes(data.user?.rol)) {
    const error = new Error("Esta cuenta no corresponde a este tipo de acceso");
    error.esRolInvalido = true;
    throw error;
  }
  localStorage.setItem("token", data.token);
  configurarToken(data.token);
  return data;
};

export const registrarUsuario = async (usuario, rol = "CLIENT") => {
  localStorage.removeItem("token");
  configurarToken(null);
  const { data } = await clienteAxios.post("/auth/register", { ...usuario, role: rol });
  const token = data.token ?? data.Token;
  if (token) {
    localStorage.setItem("token", token);
    configurarToken(token);
  }
  return data;
};

export const obtenerPerfil = async () => {
  configurarToken(localStorage.getItem("token"));
  try {
    const { data } = await clienteAxios.get("/auth/profile");
    return data;
  } catch (error) {
    localStorage.removeItem("token");
    configurarToken(null);
    throw error;
  }
};
