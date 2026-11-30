import { useState } from "react";
import { crearEnvio } from "../api/envios.js";
import { crearPago } from "../../payments/api/pagos.js";
import { construirPayloadEnvio } from "../api/envios.js";

const useGestionEnvios = () => {
  const [respuestaEnvio, guardarRespuestaEnvio] = useState(null);
  const [cargando, guardarCargando] = useState(false);
  const [alerta, guardarAlerta] = useState(null);
  const [irPagar, guardarIrPagar] = useState(false);
  const [factura, guardarFactura] = useState(null);
  const [irFactura, guardarIrFactura] = useState(false);
  const [ventanaEnvio, setVentanaEnvio] = useState(false);
  const [envio, guardarEnvio] = useState({
    nombreRemitente: "", direccionRemitente: "", cedulaRemitente: "", apellidosRemitente: "",
    telefonoRemitente: "", ciudadRemitente: "", nombreDestinatario: "", apellidosDestinatario: "",
    cedulaDestinatario: "", direccionDestinatario: "", telefonoDestinatario: "", ciudadDestinatario: "",
    descripcionPaquete: "", pesoPaquete: "", valorDeclarado: "", dimensionesPaquete: "",
  });
  const [pago, guardarPago] = useState({ orderId: "", payingPerson: "", methodPaymentName: "", observation: "" });

  const onChangeEnvio = (evento) => guardarEnvio((actual) => ({ ...actual, [evento.target.name]: evento.target.value }));
  const onChangePago = (evento) => guardarPago((actual) => ({ ...actual, [evento.target.name]: evento.target.value }));

  const onSubmit = async (evento) => {
    evento.preventDefault();
    guardarCargando(true);
    guardarAlerta(null);
    try {
      const respuesta = await crearEnvio(construirPayloadEnvio(envio));
      setVentanaEnvio(false);
      guardarIrPagar(true);
      guardarRespuestaEnvio(respuesta);
      guardarPago((actual) => ({ ...actual, orderId: respuesta.trackingNumber }));
    } catch (error) {
      guardarAlerta({ mensaje: error.response?.data?.msg || "Hubo un error al guardar el envío" });
    } finally {
      guardarCargando(false);
    }
  };

  const onSubmitPago = async () => {
    guardarCargando(true);
    guardarAlerta(null);
    try {
      const respuesta = await crearPago(pago);
      guardarIrPagar(false);
      guardarFactura(respuesta.data);
      guardarIrFactura(true);
    } catch (error) {
      guardarAlerta({ mensaje: error.response?.data?.msg || "Hubo un error al guardar el pago" });
    } finally {
      guardarCargando(false);
    }
  };

  return {
    respuestaEnvio, cargando, alerta, irPagar, factura, irFactura, envio, pago, ventanaEnvio,
    guardarAlerta, guardarIrPagar, guardarIrFactura, setVentanaEnvio,
    onChangeEnvio, onChangePago, onSubmit, onSubmitPago,
  };
};

export default useGestionEnvios;
