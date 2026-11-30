import React from "react";
import FormNewShipment from "../components/FormNewShipment";
import Payment from "../../payments/pages/PaymentPage";
import Factura from "../../payments/pages/FacturaPage";
import useGestionEnvios from "../hooks/useGestionEnvios.jsx";
import { IconoBuscar, IconoNuevoPaquete, IconoPersonas } from "../../../components/iconos/index";


const Shipments = () => {
    const { respuestaEnvio, cargando, alerta, irPagar, factura, irFactura, envio, pago, ventanaEnvio, guardarIrPagar, guardarIrFactura, setVentanaEnvio, onChangeEnvio, onChangePago, onSubmit, onSubmitPago } = useGestionEnvios();

    return (
        <div className="flex justify-around items-center w-full h-20  ">
            <div className="flex justify-center items-center w-44 h-20 ">
                <button
                    onClick={() => setVentanaEnvio(!ventanaEnvio)}
                    className="flex flex-col justify-center items-center  w-40 h-16 transition-all duration-500 ease-in-out hover:bg-emerald-600 
            rounded-2xl hover:shadow-lg shadow-emerald-800 hover:scale-110 active:scale-95
            bg-slate-500 cursor-pointer text-white"
                >
                    <IconoNuevoPaquete className="size-10" aria-hidden="true" />
                    Nuevo Envío
                </button>
                {ventanaEnvio && (
                    <div className="flex flex-col absolute top-9 left-1/2 -translate-x-1/2 gap-4 bg-white rounded-lg shadow-lg p-6 z-50">
                        <div className="text-center text-2xl ">
                            <h2>Formulario de Nuevo Envío</h2>
                        </div>
                        {alerta && (
                            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                                {alerta}
                            </div>
                        )}
                        <form onSubmit={onSubmit}>
                            <FormNewShipment
                                envio={envio}
                                onChangeEnvio={onChangeEnvio}
                            />
                            <div className="flex items-center justify-center gap-4">
                                <button
                                    type="submit"
                                    disabled={cargando}
                                    className="cursor-pointer w-full h-full bg-blue-800 text-white rounded-2xl p-3 transition-all duration-500 ease-in-out hover:bg-blue-600 hover:shadow-lg shadow-blue-800 hover:scale-100 active:scale-90">
                                    Pagar
                                </button>
                                <button
                                    className="cursor-pointer w-72 h-full bg-red-800 text-white rounded-2xl p-3 transition-all duration-500 ease-in-out hover:bg-red-600 hover:shadow-lg shadow-red-800 hover:scale-100 active:scale-90"
                                    type="button"
                                    onClick={() => setVentanaEnvio(!ventanaEnvio)}
                                >
                                    Cancelar
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {irPagar && (
                    <div className="flex flex-col absolute top-9 left-1/2 -translate-x-1/2 gap-4 bg-white rounded-lg shadow-lg p-6 z-50">
                        <div className="text-center text-2xl">
                            <h2>Información de Pago</h2>
                        </div>
                        <Payment
                            pago={pago}
                            respuestaEnvio={respuestaEnvio}
                            onChangePago={onChangePago}
                            onSubmitPago={onSubmitPago}
                        />
                        <button
                            className="cursor-pointer w-full h-full bg-red-800 text-white rounded-2xl p-3 transition-all duration-500 ease-in-out hover:bg-red-600 hover:shadow-lg shadow-red-800 hover:scale-100 active:scale-90"
                            type="button"
                            onClick={() => guardarIrPagar(false)}
                        >
                            Cancelar
                        </button>
                    </div>
                )}

                {irFactura && (
                    <div className="flex flex-col absolute top-9 left-1/2 -translate-x-1/2 gap-4 bg-white rounded-lg shadow-lg p-6 z-50 max-w-2xl w-96">
                        <div className="text-center text-2xl">
                            <h2>Factura de Pago</h2>
                        </div>
                        <Factura
                            factura={factura}
                        />
                        <button
                            className="cursor-pointer w-full h-full bg-red-800 text-white rounded-2xl p-3 transition-all duration-500 ease-in-out hover:bg-red-600 hover:shadow-lg shadow-red-800 hover:scale-100 active:scale-90"
                            type="button"
                            onClick={() => guardarIrFactura(false)}
                        >
                            Cancelar
                        </button>
                    </div>
                )}
            </div>
            <div className="flex justify-center items-center  w-44 h-20">
                <button
                    className="flex flex-col justify-center items-center  w-40 h-16 transition-all duration-500 ease-in-out hover:bg-emerald-600 
            rounded-2xl hover:shadow-lg shadow-emerald-800 hover:scale-110 active:scale-95
            bg-slate-500 cursor-pointer text-white"
                >
                    <IconoBuscar className="size-10" aria-hidden="true" />
                    Buscar Envío
                </button>
            </div>
            <div className="flex justify-center items-center w-44 h-20">
                <button
                    className="flex flex-col justify-center items-center  w-40 h-16 transition-all duration-500 ease-in-out hover:bg-emerald-600 
            rounded-2xl hover:shadow-lg shadow-emerald-800 hover:scale-110 active:scale-95
            bg-slate-500 cursor-pointer text-white"
                >
                    <IconoPersonas className="size-10" aria-hidden="true" />
                    Buscar Repartidores
                </button>
            </div>
        </div>
    );
};
export default Shipments;
