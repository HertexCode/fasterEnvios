import { useState } from "react";

const useEncabezadoInicio = () => {
  const [menuAbierto, guardarMenuAbierto] = useState(false);
  const cambiarMenu = () => guardarMenuAbierto((actual) => !actual);
  return { menuAbierto, cambiarMenu };
};

export default useEncabezadoInicio;
