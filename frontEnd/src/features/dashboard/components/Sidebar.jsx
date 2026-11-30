import React from 'react'

import LogoAguila from "../../../assets/Logo-aguila.png";
import { IconoActividad, IconoAlerta, IconoBodega, IconoConfiguracion, IconoEscudo, IconoMensaje, IconoPaquete, IconoPersonas, IconoSalir } from "../../../components/iconos/index";
import useSidebar from "../hooks/useSidebar.jsx";

const Sidebar = () => {

    const { salir } = useSidebar();

    return (
        <aside className='fixed inset-y-0 left-0 w-64 bg-white flex flex-col h-screen border-r border-gray-200 z-50 overflow-y-auto'>
            
            {/* Sección 1: Logo y Nombre */}
            <div className='flex justify-center h-25 py-6 px-4 pb-8'>
                <img className="align-center size-20" src={LogoAguila} alt="Logo" />
                <div className='flex items-center ml-2'>
                    <div className='flex items-end'>
                        <h3 className='text-2xl font-bold'>Faster</h3>
                    <span className="text-sm text-gray-600">Envios</span>
                    </div>
                    
                </div>
            </div>

            {/* Sección 2: Opciones de Menú */}
            <div className='flex flex-col  py-6 px-2'>
                <div className="flex items-center w-auto h-10 gap-4 pl-8 pr-2 py-2 rounded-lg  cursor-pointer hover:bg-gray-200">
                    <IconoActividad aria-hidden="true" className='w-5 h-5' />
                    <h2 className='text-base '>Dashboard</h2>
                </div>
                <div className='flex items-center w-auto h-10 gap-4 pl-8 pr-2 py-2 rounded-lg cursor-pointer hover:bg-gray-200'>
                    <IconoPaquete aria-hidden="true" className='w-5 h-5' />
                    <h3 className='text-base'>Paquetes</h3>
                </div>
                <div className='flex items-center w-auto h-10 gap-4 pl-8 pr-2 py-2 rounded-lg cursor-pointer hover:bg-gray-200'>
                    <IconoAlerta aria-hidden="true" className='w-5 h-5' />
                    <h3 className='text-base'>Alertas</h3>
                </div>
                <div className='flex items-center w-auto h-10 gap-4 pl-8 pr-2 py-2 rounded-lg cursor-pointer hover:bg-gray-200'>
                    <IconoActividad aria-hidden="true" className='w-5 h-5' />
                    <h3 className='text-base'>Estadisticas</h3>
                </div>
                <div className='flex items-center w-auto h-10 gap-4 pl-8 pr-2 py-2 rounded-lg cursor-pointer hover:bg-gray-200'>
                    <IconoPersonas aria-hidden="true" className='w-5 h-5' />
                    <h3 className='text-base'>Repartidores</h3>
                </div>
                <div className='flex items-center w-auto h-10 gap-4 pl-8 pr-2 py-2 rounded-lg cursor-pointer hover:bg-gray-200'>
                    <IconoMensaje aria-hidden="true" className='w-5 h-5' />
                    <h3 className='text-base'>Mensajes</h3>
                </div>
                <div className='flex items-center w-auto h-10 gap-4 pl-8 pr-2 py-2 rounded-lg cursor-pointer hover:bg-gray-200'>
                    <IconoBodega aria-hidden="true" className='w-5 h-5' />
                    <h3 className='text-base'>Bodega</h3>
                </div>
            </div>

            {/* Sección 3: Espacio Vacío */}
            <div className='flex-1'></div>

            {/* Sección 4: Opciones Inferiores */}
            <div className='flex flex-col  py-4 px-2'>
                <div className='flex items-center w-auto h-10 gap-4 pl-8 pr-2 py-2 rounded-lg cursor-pointer hover:bg-gray-200'>
                    <IconoEscudo aria-hidden="true" className='w-5 h-5' />
                    <h3 className='text-base'>Ayuda IA</h3>
                </div>
                <div className='flex items-center w-auto h-10 gap-4 pl-8 pr-2 py-2 rounded-lg cursor-pointer hover:bg-gray-200'>
                    <IconoConfiguracion aria-hidden="true" className='w-5 h-5' />
                    <h3 className='text-base'>Configuraciones</h3>
                </div>
                <div 
                className='flex items-center w-auto h-10 gap-4 pl-8 pr-2 py-2 rounded-lg cursor-pointer hover:bg-gray-200'
                onClick={salir}>
                
                    <IconoSalir aria-hidden="true" className='w-5 h-5' />
                    <h3 className='text-base'>Salir</h3>
                </div>
            </div>

        </aside>
    );
}
export default Sidebar;
