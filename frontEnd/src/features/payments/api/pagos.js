import clienteAxios from "../../../api/clienteAxios.js";

export const crearPago = (pago) => clienteAxios.post("/payments/payment", pago);
