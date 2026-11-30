import {Navigate, Outlet} from "react-router-dom";
import useAuth from "../hooks/useAuth.jsx";

const RutaProtegida = ({rolesPermitidos, rutaLogin = "/login"}) => {

const{auth, cargando} = useAuth();

if (cargando) return <div>Cargando...</div>;
if(!auth?.id) return <Navigate to={rutaLogin} />;

if (rolesPermitidos && !rolesPermitidos.includes(auth.rol)) {
        return <Navigate to={rutaLogin} />;
    }
    return <Outlet />;

}
export default RutaProtegida;
