//Este archivo hará tres cosas: autenticar al usuario, verificar el token al cargar la app y cerrar sesión.

import { useState, useEffect, createContext } from "react";
import { configurarToken, obtenerPerfil } from "../../../api/autenticacionApi.js";

const ContextoAutenticacion = createContext();

const ProveedorAutenticacion = ({ children }) => {

    const [autenticacion, guardarAutenticacion] = useState({});
    const [cargando, guardarCargando] = useState(true);

    useEffect(() => {
        const autenticarUsuario = async () => {
            const token = localStorage.getItem("token");
            if (!token) {
                guardarCargando(false);
                return;
            }
            configurarToken(token);
            try {
                guardarAutenticacion(await obtenerPerfil());
            } catch (error) {
                console.log(error.response?.data?.msg || "Error al autenticar al usuario");
                guardarAutenticacion({});
            }
            guardarCargando(false);
        }
        autenticarUsuario();
    }, []);
    return (
        <ContextoAutenticacion.Provider
            value={{
                autenticacion,
                guardarAutenticacion,
                cargando
            }}
        >
            {children}
        </ContextoAutenticacion.Provider>
    );
};

export { ProveedorAutenticacion };
export default ContextoAutenticacion;
