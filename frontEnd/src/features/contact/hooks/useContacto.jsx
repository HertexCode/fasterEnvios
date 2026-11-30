import { useState } from "react";

const useContacto = () => {
  const [formData, guardarFormData] = useState({ nombre: "", email: "", telefono: "", asunto: "consulta_general", mensaje: "" });
  const [enviado, guardarEnviado] = useState(false);

  const cambiarFormulario = (evento) => guardarFormData((actual) => ({ ...actual, [evento.target.name]: evento.target.value }));
  const enviarFormulario = (evento) => {
    evento.preventDefault();
    if (!formData.nombre || !formData.email || !formData.mensaje) return;
    guardarEnviado(true);
    guardarFormData({ nombre: "", email: "", telefono: "", asunto: "consulta_general", mensaje: "" });
    setTimeout(() => guardarEnviado(false), 5000);
  };

  return { formData, enviado, cambiarFormulario, enviarFormulario };
};

export default useContacto;
