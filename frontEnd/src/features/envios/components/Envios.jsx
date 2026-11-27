import React, { useState } from "react";
import FormularioNuevoEnvio from "./FormularioNuevoEnvio";
import Pago from "./Pago"
import Factura from "./Factura"
import NuevoEnvio from "../../../assets/nuevo-envio.svg";
import BuscarEnvio from "../../../assets/buscar-envio.svg";
import BuscarRepartidores from "../../../assets/buscar-persona.svg";
import { crearEnvio, registrarPago } from "../../../api/enviosApi.js";
import Boton from "../../../components/Boton.jsx";


const Envios = () => {

    const [respuestaEnvio, guardarRespuestaEnvio] = useState(null);
    const [cargando, guardarCargando] = useState(false)
    const [alerta, guardarAlerta] = useState(null)
    const [irPagar, guardarIrPagar] = useState(false);
    const [factura, guardarFactura] = useState(null)
    const [irFactura, guardarIrFactura] = useState(false)
    const [envio, guardarEnvio] = useState({
        nombreRemitente: "",
        direccionRemitente: "",
        cedulaRemitente: "",
        apellidosRemitente: "",
        telefonoRemitente: "",
        ciudadRemitente: "",
        nombreDestinatario: "",
        apellidosDestinatario: "",
        cedulaDestinatario: "",
        direccionDestinatario: "",
        telefonoDestinatario: "",
        ciudadDestinatario: "",
        descripcionPaquete: "",
        pesoPaquete: "",
        valorDeclarado: "",
        dimensionesPaquete: "",
    });
    const construirDatosEnvio = (envio) => ({
        sender: {
            name: envio.nombreRemitente,
            lastName: envio.apellidosRemitente,
            identityDocument: envio.cedulaRemitente,
            phoneNumber: envio.telefonoRemitente,
            address: envio.direccionRemitente,
            city: {
                name: envio.ciudadRemitente
            }
        },
        addressee: {
            name: envio.nombreDestinatario,
            lastName: envio.apellidosDestinatario,
            identityDocument: envio.cedulaDestinatario,
            phoneNumber: envio.telefonoDestinatario,
            address: envio.direccionDestinatario,
            city: {
                name: envio.ciudadDestinatario
            }
        },
        packages: {
            weightKg: envio.pesoPaquete,
            dimensions: envio.dimensionesPaquete,
            declaredValue: envio.valorDeclarado,
            description: envio.descripcionPaquete
        }
    });

    const [pago, guardarPago] = useState({

        orderId: "",
        payingPerson: "",
        methodPaymentName: "",
        observation: ''

    })
    const [ventanaEnvio, guardarVentanaEnvio] = useState(false);
    const alCambiarEnvio = (evento) => {
        guardarEnvio({
            ...envio,
            [evento.target.name]: evento.target.value
        });
    }
    const alCambiarPago = (evento) => {
        
        guardarPago(anterior => ({
        ...anterior,
        [evento.target.name]: evento.target.value
    }));
    }
    const enviarFormulario = async evento => {
        const datosEnvio = construirDatosEnvio(envio);
        //evita, que el navegador recargue y se pierdan los datos si no que empieza a manejarlo react
        evento.preventDefault();
        //conectarme con el back
        try {
            const respuesta = await crearEnvio(datosEnvio)
            guardarVentanaEnvio(false)
            guardarIrPagar(true)
            guardarRespuestaEnvio(respuesta);
            guardarPago(anterior => ({
                ...anterior,
                orderId: respuesta.trackingNumber
            }));
        } catch (error) {
            const mensaje = error.response?.data?.msg || "Hubo un error al guardar el envio";
            guardarAlerta({ mensaje })
        } finally {
            guardarCargando(true)
        }
    }
    const enviarPago = async () => {
        //guardar pago
        try {
            const respuesta = await registrarPago(pago)
            guardarIrPagar(false);
            guardarFactura(respuesta);
            guardarIrFactura(true);
        } catch (error) {
            const mensaje = error.response?.data?.msg || "Hubo un error al guardar el envío"
            guardarAlerta({ mensaje })
        } finally {
            guardarCargando(true)
        }
    }


    return (
        <div className="flex justify-around items-center w-full h-20  ">
            <div className="flex justify-center items-center w-44 h-20 ">
                <button
                    onClick={() => guardarVentanaEnvio(!ventanaEnvio)}
                    className="flex flex-col justify-center items-center  w-40 h-16 transition-all duration-500 ease-in-out hover:bg-emerald-600 
            rounded-none hover:shadow-none shadow-emerald-800 hover:scale-110 active:scale-95
            bg-linear-to-r from-gray-300 to-gray-500 cursor-pointer text-white"
                >
                    <img className="size-10" src={NuevoEnvio} alt="Nuevo Envío" />
                    Nuevo Envío
                </button>
                {ventanaEnvio && (
                    <div className="flex flex-col absolute top-9 left-1/2 -translate-x-1/2 gap-4 bg-white rounded-none shadow-none p-6 z-50">
                        <div className="text-center text-2xl ">
                            <h2>Formulario de Nuevo Envío</h2>
                        </div>
                        {alerta && (
                            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                                {alerta}
                            </div>
                        )}
                        <form onSubmit={enviarFormulario}>
                            <FormularioNuevoEnvio
                                envio={envio}
                                alCambiarEnvio={alCambiarEnvio}
                            />
                            <div className="flex items-center justify-center gap-4">
                                <Boton
                                    type="submit"
                                    disabled={cargando}
                                    variante="informacion"
                                    className="h-full w-full rounded-none p-3">
                                    Pagar
                                </Boton>
                                <Boton
                                    variante="peligro"
                                    className="h-full w-72 rounded-none p-3"
                                    type="button"
                                    onClick={() => guardarVentanaEnvio(!ventanaEnvio)}
                                >
                                    Cancelar
                                </Boton>
                            </div>
                        </form>
                    </div>
                )}

                {irPagar && (
                    <div className="flex flex-col absolute top-9 left-1/2 -translate-x-1/2 gap-4 bg-white rounded-none shadow-none p-6 z-50">
                        <div className="text-center text-2xl">
                            <h2>Información de Pago</h2>
                        </div>
                        <Pago
                            pago={pago}
                            respuestaEnvio={respuestaEnvio}
                            alCambiarPago={alCambiarPago}
                            enviarPago={enviarPago}
                        />
                        <Boton
                            variante="peligro"
                            className="h-full w-full rounded-none p-3"
                            type="button"
                            onClick={() => guardarIrPagar(false)}
                        >
                            Cancelar
                        </Boton>
                    </div>
                )}

                {irFactura && (
                    <div className="flex flex-col absolute top-9 left-1/2 -translate-x-1/2 gap-4 bg-white rounded-none shadow-none p-6 z-50 max-w-2xl w-96">
                        <div className="text-center text-2xl">
                            <h2>Factura de Pago</h2>
                        </div>
                        <Factura
                            factura={factura}
                        />
                        <Boton
                            variante="peligro"
                            className="h-full w-full rounded-none p-3"
                            type="button"
                            onClick={() => guardarIrFactura(false)}
                        >
                            Cancelar
                        </Boton>
                    </div>
                )}
            </div>
            <div className="flex justify-center items-center  w-44 h-20">
                <button
                    className="flex flex-col justify-center items-center  w-40 h-16 transition-all duration-500 ease-in-out hover:bg-emerald-600 
            rounded-none hover:shadow-none shadow-emerald-800 hover:scale-110 active:scale-95
            bg-linear-to-r from-gray-300 to-gray-500 cursor-pointer text-white"
                >
                    <img className="size-10" src={BuscarEnvio} alt="Buscar Envío" />
                    Buscar Envío
                </button>
            </div>
            <div className="flex justify-center items-center w-44 h-20">
                <button
                    className="flex flex-col justify-center items-center  w-40 h-16 transition-all duration-500 ease-in-out hover:bg-emerald-600 
            rounded-none hover:shadow-none shadow-emerald-800 hover:scale-110 active:scale-95
            bg-linear-to-r from-gray-300 to-gray-500 cursor-pointer text-white"
                >
                    <img
                        className="size-10"
                        src={BuscarRepartidores}
                        alt="Buscar Repartidores"
                    />
                    Buscar Repartidores
                </button>
            </div>
        </div>
    );
};
export default Envios;
