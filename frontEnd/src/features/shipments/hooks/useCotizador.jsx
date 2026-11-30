import { useState } from "react";
import { calcularTarifa } from "../api/envios.js";

const useCotizador = () => {
  const [params, setParams] = useState({
    origen: "Bogotá, D.C.", destino: "Medellín, Antioquia", peso: 2,
    largo: 20, ancho: 15, alto: 10, valorDeclarado: 100000,
  });
  const [resultado, setResultado] = useState(() => calcularTarifa("Bogotá, D.C.", "Medellín, Antioquia", 2, 20, 15, 10));

  const cambiarCotizacion = (evento) => {
    const actualizados = {
      ...params,
      [evento.target.name]: evento.target.type === "number" ? parseFloat(evento.target.value) || 0 : evento.target.value,
    };
    setParams(actualizados);
    setResultado(calcularTarifa(actualizados.origen, actualizados.destino, actualizados.peso, actualizados.largo, actualizados.ancho, actualizados.alto));
  };

  return { params, resultado, cambiarCotizacion };
};

export default useCotizador;
