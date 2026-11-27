import clienteApi from "./clienteApi.js";

export async function iniciarSesion(credenciales) {
  const { data: datosRespuesta } = await clienteApi.post("/auth/login", credenciales);
  return datosRespuesta;
}

export async function registrarUsuario(usuario) {
  const { data: datosRespuesta } = await clienteApi.post("/auth/register", usuario);
  return datosRespuesta;
}

export async function obtenerPerfil() {
  const { data: datosRespuesta } = await clienteApi.get("/auth/profile");
  return datosRespuesta;
}

export function configurarToken(token) {
  if (token) clienteApi.defaults.headers.common.Authorization = `Bearer ${token}`;
  else delete clienteApi.defaults.headers.common.Authorization;
}
