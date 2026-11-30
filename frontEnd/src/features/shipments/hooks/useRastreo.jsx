import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { rastrearEnvio } from "../api/envios.js";

const useRastreo = () => {
  const [parametros, cambiarParametros] = useSearchParams();
  const guiaParam = parametros.get("guia") || "";
  const [guiaInput, guardarGuiaInput] = useState(guiaParam);
  const [envioData, guardarEnvioData] = useState(null);
  const [cargando, guardarCargando] = useState(false);
  const [error, guardarError] = useState(null);

  const consultarGuia = useCallback(async (codigoGuia) => {
    if (!codigoGuia.trim()) return;
    guardarCargando(true);
    guardarError(null);
    try {
      guardarEnvioData(await rastrearEnvio(codigoGuia));
    } catch (fallo) {
      guardarError(fallo.message || "Error al consultar la guía.");
      guardarEnvioData(null);
    } finally {
      guardarCargando(false);
    }
  }, []);

  useEffect(() => {
    const guiaInicial = guiaParam || "FE-892341";
    guardarGuiaInput(guiaInicial);
    consultarGuia(guiaInicial);
  }, [guiaParam, consultarGuia]);

  const enviarConsulta = (evento) => {
    evento.preventDefault();
    if (!guiaInput.trim()) return;
    cambiarParametros({ guia: guiaInput.trim() });
    consultarGuia(guiaInput.trim());
  };

  return { guiaInput, guardarGuiaInput, envioData, cargando, error, enviarConsulta };
};

export default useRastreo;
