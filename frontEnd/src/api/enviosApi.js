import clienteApi from "./clienteApi.js";

export async function crearEnvio(datosEnvio) {
  const { data: datosRespuesta } = await clienteApi.post("/shipments/newShipment", datosEnvio);
  return datosRespuesta;
}

export async function registrarPago(datosPago) {
  const { data: datosRespuesta } = await clienteApi.post("/payments/payment", datosPago);
  return datosRespuesta;
}
