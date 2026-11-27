import React from "react";
import iconoBuscar from "../../../assets/search.svg";
import Campana from "../../../assets/campana.svg";
import imagenPerfil from "../../../assets/foto-perfil.png";
import usarAutenticacion from "../../autenticacion/hooks/usarAutenticacion.jsx";

const EncabezadoPanelAliado = () => {
    const [buscar, guardarBusqueda] = React.useState({ buscar: "" });
    const { autenticacion } = usarAutenticacion();
    const nombre = autenticacion?.name;

    const alCambiar = evento => {
        guardarBusqueda({
            ...buscar,
            [evento.target.name]: evento.target.value
        });
    };

    return (
        <div className="flex justify-between rounded-none items-center gap-8   px-6 ">
            <div className="flex ">
                <h1 className="text-2xl font-sans">Bienvenido {nombre}</h1>
            </div>


            <div className="flex flex-1 mx-10 gap-1 max-w-xs bg-white rounded-none px-1 border border-gray-200">
                <button className="cursor-pointer"><img src={iconoBuscar} alt="buscar" className="w-5 h-5" /></button>
                <input
                    className="flex-1 outline-none  bg-transparent"
                    type="text"
                    name="buscar"
                    value={buscar.buscar} // Corregido: .buscar
                    placeholder="Buscar..."
                    onChange={alCambiar}
                />
            </div>

            <div className="flex gap-2 justify-content items-center">
                <button className="flex justify-center items-center bg-white rounded-full cursor-pointer size-8
                hover:bg-green-600 transition-colors  duration-500 ease-in-out hover:scale-110 active:scale-95">
                    <img src={Campana} alt="campana" className="size-5" />
                </button>
                <button className="overflow-hidden rounded-full border-2 cursor-pointer border-white shadow-none">
                    <img className="size-8 object-cover" src={imagenPerfil} alt="perfil" />
                </button>
            </div>
        </div>
    );
}
export default EncabezadoPanelAliado;
