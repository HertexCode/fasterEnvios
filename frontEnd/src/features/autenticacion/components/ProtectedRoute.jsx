import {Navigate, Outlet} from "react-router-dom";
import usarAutenticacion from "../hooks/usarAutenticacion.jsx";

const RutaProtegida = ({rolesPermitidos}) => {

const{autenticacion, cargando} = usarAutenticacion();

if (cargando) return <div>Cargando...</div>;
if(!autenticacion?.id) return <Navigate to="/login-aliado" />;

if (rolesPermitidos && !rolesPermitidos.includes(autenticacion.rol)) {
        return <Navigate to="/login-aliado" />;
    }
    return <Outlet />;

}
export default RutaProtegida;
