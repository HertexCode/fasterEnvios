import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { calcularTarifa } from "../../shipments/api/envios.js";

const useInicio = () => {
  const navegar = useNavigate();
  const [guiaTracking, guardarGuiaTracking] = useState("");
  const [cotizacion, guardarCotizacion] = useState({ origen: "Bogotá, D.C.", destino: "Medellín, Antioquia", peso: "2" });
  const [resultadoCotizacion, guardarResultadoCotizacion] = useState(() => calcularTarifa("Bogotá, D.C.", "Medellín, Antioquia", 2));

  const rastrearEnvio = (evento) => {
    evento.preventDefault();
    if (guiaTracking.trim()) navegar(`/rastrear?guia=${encodeURIComponent(guiaTracking.trim())}`);
  };

  const cambiarCotizacion = (evento) => {
    const actualizada = { ...cotizacion, [evento.target.name]: evento.target.value };
    guardarCotizacion(actualizada);
    guardarResultadoCotizacion(calcularTarifa(actualizada.origen, actualizada.destino, actualizada.peso));
  };

  return { guiaTracking, guardarGuiaTracking, cotizacion, resultadoCotizacion, rastrearEnvio, cambiarCotizacion };
};

export default useInicio;
