import React from "react";
import { Link } from 'react-router-dom';
import LogoAguila from "../../../assets/Logo-aguila.png";
import { IconoBuscar } from "../../../components/iconos/index";
import useEncabezadoInicio from "../hooks/useEncabezadoInicio.jsx";

const Header = ({ titulo }) => {
    const { menuAbierto, cambiarMenu } = useEncabezadoInicio();

    return (
        <header className="m-0 flex items-center justify-between bg-[#4A9DA5] pb-6">
            <nav className="flex w-full items-center justify-around">
                <ul className="flex flex-1 list-none items-baseline justify-evenly p-0">
                    <li>
                        <a className="relative text-[1.2rem] text-[#F2F2F2] no-underline transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#F2F2F2] after:transition-all after:duration-300 hover:after:w-full" href="#nosotros">Nosotros</a>
                    </li>
                    <li>
                        <a className="relative text-[1.2rem] text-[#F2F2F2] no-underline transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#F2F2F2] after:transition-all after:duration-300 hover:after:w-full" href="#servicios">Servicios</a>
                    </li>
                    <li>
                        <a className="relative text-[1.2rem] text-[#F2F2F2] no-underline transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#F2F2F2] after:transition-all after:duration-300 hover:after:w-full" href="#consulta">Consulta</a>
                    </li>
                </ul>
                <div className="flex justify-center">
                    <img className="h-auto w-[clamp(10rem,35vw,18.75rem)] max-w-full pt-[0.425rem]" src={LogoAguila} alt={titulo} />
                </div>

                <ul className="relative flex flex-1 list-none flex-row items-baseline justify-end gap-5 p-0">
                    <li>
                        <a className="relative text-[1.2rem] text-[#F2F2F2] no-underline transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#F2F2F2] after:transition-all after:duration-300 hover:after:w-full" href="#únete">Únete</a>
                    </li>
                    <li>
                        <a className="relative text-[1.2rem] text-[#F2F2F2] no-underline transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#F2F2F2] after:transition-all after:duration-300 hover:after:w-full" href="#contactanos">Contactanos</a>
                    </li>
                    <button
                        onClick={() => cambiarMenu()}
                        className="flex h-8 w-36 cursor-pointer items-center rounded-full bg-green-600 px-6 py-3 text-sm text-white transition-colors hover:bg-green-800 hover:text-white"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                    >
                        Iniciar Sesion
                    </button>
                    {menuAbierto && (
                        <div className="absolute right-14 top-full z-50 mt-2 flex w-36 flex-col items-center rounded-2xl bg-gray-600 shadow-lg">
                            <Link to="/login" className="block px-4 py-1 text-sm text-white ">
                                Iniciar sesión como cliente
                            </Link>
                        </div>
                    )}
                </ul>
            </nav>
            <div className="absolute left-1/2 z-[1] w-[90%] max-w-[600px] -translate-x-1/2">
                <div className="flex items-center rounded-[3.125rem] border-[5px] border-[#28B463] bg-[#F2F2F2] p-[5px] shadow-[0_4px_15px_rgba(0,0,0,0.1)]">
                    <input
                        className="h-10 w-full rounded-l-[3.125rem] border-0 bg-[#F2F2F2] pl-5 text-[1.1rem] text-[#333] outline-none shadow-none"
                        type="text"
                        placeholder="Ingresa Numero de Guia"
                    />
                    <button className="flex size-[2.8125rem] items-center justify-center rounded-full border-0 bg-[#28B463] text-[#333] transition-colors hover:cursor-pointer hover:bg-[#4A9DA5]">
                        <IconoBuscar className="size-5" aria-hidden="true" />
                    </button>
                </div>
            </div>
        </header>
    );
};
export default Header;
