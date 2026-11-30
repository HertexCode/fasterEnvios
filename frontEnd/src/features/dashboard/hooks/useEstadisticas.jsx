import { useState } from "react";

const datosGrafica = [
  { month: "Ene", envios: 400 }, { month: "Feb", envios: 300 }, { month: "Mar", envios: 500 },
  { month: "Abr", envios: 400 }, { month: "May", envios: 600 }, { month: "Jun", envios: 700 },
];
const datosDiarios = {
  "2026-04-1": { envios: 15, pendientes: 3 },
  "2026-04-2": { envios: 8, pendientes: 1 },
  "2026-04-3": { envios: 12, pendientes: 2 },
};

const useEstadisticas = () => {
  const [fechaSeleccionada, setFechaSeleccionada] = useState(new Date());
  const claveFecha = fechaSeleccionada.toISOString().split("T")[0];
  const enviosDelDia = datosDiarios[claveFecha] || { envios: 0, pendientes: 0 };
  const porcentajeSaturacion = enviosDelDia.envios > 10 ? 85 : 40;
  const datosGraficaCircular = [{ value: porcentajeSaturacion }, { value: 100 - porcentajeSaturacion }];

  const obtenerSemana = (fecha) => {
    const diasDesdeLunes = fecha.getDay() === 0 ? 6 : fecha.getDay() - 1;
    const lunes = new Date(fecha);
    lunes.setDate(fecha.getDate() - diasDesdeLunes);
    return Array.from({ length: 7 }, (_, indice) => {
      const dia = new Date(lunes);
      dia.setDate(lunes.getDate() + indice);
      return dia;
    });
  };
  const esDiaSeleccionado = (dia) => dia.toDateString() === fechaSeleccionada.toDateString();

  return { datosGrafica, datosGraficaCircular, porcentajeSaturacion, fechaSeleccionada, setFechaSeleccionada, obtenerSemana, esDiaSeleccionado };
};

export default useEstadisticas;
