import { useContext } from "react";
import ContextoAutenticacion from "../context/ProveedorAutenticacion.jsx";

const usarAutenticacion = () => {
    return useContext(ContextoAutenticacion);
}

export default usarAutenticacion;
