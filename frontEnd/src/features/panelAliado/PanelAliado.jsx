import React from "react";
import BarraLateral from "./components/BarraLateral.jsx";
import EncabezadoPanelAliado from "./components/EncabezadoPanelAliado.jsx";
import Envios from "../envios/components/Envios.jsx";
import Metricas from "./components/Metricas.jsx";
import Estadisticas from "./components/Estadisticas.jsx";

const PanelAliado = () => {
    return (
        <div className="flex min-h-screen w-full bg-slate-50">
            <BarraLateral />

            <main className="ml-64 flex min-w-0 flex-1 flex-col p-4 max-md:ml-0 sm:p-6">
                    <EncabezadoPanelAliado />
                    <Envios />
                    <Metricas />
                    <Estadisticas />
            </main>
        </div>
    );
}
export default PanelAliado;
