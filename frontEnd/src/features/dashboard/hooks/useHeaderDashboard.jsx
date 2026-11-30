import { useState } from "react";
import useAuth from "../../auth/hooks/useAuth.jsx";

const useHeaderDashboard = () => {
  const [busqueda, guardarBusqueda] = useState("");
  const { auth } = useAuth();
  const cambiarBusqueda = (evento) => guardarBusqueda(evento.target.value);
  return { busqueda, nombre: auth?.name, cambiarBusqueda };
};

export default useHeaderDashboard;
