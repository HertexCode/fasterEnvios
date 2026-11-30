import { IconoBuscar, IconoCampana } from "../../../components/iconos/index";
import LogoAguila from "../../../assets/Logo-aguila.png";
import useAuth from "../../auth/hooks/useAuth.jsx"; 

const HederDashboardAliado = () => {
    const { busqueda, nombre, cambiarBusqueda } = useHeaderDashboard();

    return (
        <div className="flex justify-between rounded-2xl items-center gap-8   px-6 ">
            <div className="flex ">
                <h1 className="text-2xl font-sans">Bienvenido {nombre}</h1>
            </div>


            <div className="flex flex-1 mx-10 gap-1 max-w-xs bg-white rounded-3xl px-1 border border-gray-200">
                <button className="cursor-pointer"><IconoBuscar aria-hidden="true" className="w-5 h-5" /></button>
                <input
                    className="flex-1 outline-none  bg-transparent"
                    type="text"
                    name="buscar"
                    value={busqueda} // Corregido: .buscar
                    placeholder="Buscar..."
                    onChange={cambiarBusqueda}
                />
            </div>

            <div className="flex gap-2 justify-content items-center">
                <button className="flex justify-center items-center bg-white rounded-full cursor-pointer size-8
                hover:bg-green-600 transition-colors  duration-500 ease-in-out hover:scale-110 active:scale-95">
                    <IconoCampana aria-hidden="true" className="size-5" />
                </button>
                <button className="overflow-hidden rounded-full border-2 cursor-pointer border-white shadow-sm">
                    <img className="size-8 object-contain" src={LogoAguila} alt="Faster Envíos" />
                </button>
            </div>
        </div>
    );
}
export default HederDashboardAliado;
