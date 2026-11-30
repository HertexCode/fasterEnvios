//Este archivo hará tres cosas: autenticar al usuario, verificar el token al cargar la app y cerrar sesión.

import { createContext } from "react";
import useEstadoAutenticacion from "../hooks/useEstadoAutenticacion.jsx";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const { auth, guardarAuth, cargando } = useEstadoAutenticacion();

    return (
        <AuthContext.Provider
            value={{
                auth,
                guardarAuth,
                cargando
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export { AuthProvider };
export default AuthContext;
