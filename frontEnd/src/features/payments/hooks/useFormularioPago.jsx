import { useState } from "react";
import { IconoTarjeta, IconoBanco, IconoTransferencia, IconoCelular, IconoBillete } from "../../../components/iconos/index";

const useFormularioPago = ({ pago, onChangePago, onSubmitPago }) => {
  const [errores, guardarErrores] = useState({});
  const [mostrarOpciones, guardarMostrarOpciones] = useState(false);
  const metodosDePago = [
    { id: 1, nombre: "Tarjeta de Crédito", icono: IconoTarjeta },
    { id: 2, nombre: "Tarjeta de Débito", icono: IconoBanco },
    { id: 3, nombre: "Transferencia Bancaria", icono: IconoTransferencia },
    { id: 4, nombre: "Billetera Digital", icono: IconoCelular },
    { id: 5, nombre: "CONTRAENTREGA", icono: IconoBillete },
  ];

  const validarFormulario = () => {
    const nuevosErrores = {};
    if (!pago.payingPerson) nuevosErrores.payingPerson = "Selecciona quién realiza el pago";
    if (!pago.methodPaymentName) nuevosErrores.methodPaymentName = "Selecciona un método de pago";
    guardarErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const confirmarPago = (evento) => {
    evento.preventDefault();
    if (validarFormulario()) onSubmitPago();
  };

  return { errores, mostrarOpciones, setMostrarOpciones: guardarMostrarOpciones, metodosDePago, confirmarPago };
};

export default useFormularioPago;
