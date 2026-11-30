import React from "react";
import { IconoTendencia, IconoActividad } from "../../../components/iconos/index";
const Metrics = () => {
  return (
    <div className="flex justify-between items-center w-full ">

      <div className="flex flex-col items-start p-3 w-60 bg-white rounded-2xl shadow-lg border border-gray-100">
        <h3 className="text-sm font-medium  text-gray-500">Envíos Activos</h3>

        <div className="flex items-end mt-2">
          <span className="text-3xl font-sans text-slate-900">120</span>
        </div>

        <div className="flex items-center ">
          {/* Un span contenedor para toda la métrica secundaria */}
          <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
           12
            <IconoTendencia className="w-5 h-5" aria-hidden="true" />
            <span className="font-semibold"></span>
          </span>

          {/* Texto de Comparación (Estático) */}
          <span className="ml-2 text-xs text-gray-400">vs. ayer</span>
        </div>
      </div>

<div className="flex flex-col items-start p-3 w-60 bg-white rounded-2xl shadow-lg border border-gray-100">
        <h3 className="text-sm font-medium  text-gray-500">Paquetes Pendientes</h3>

        <div className="flex items-end mt-2">
          <span className="text-3xl font-sans text-slate-900">34</span>
        </div>

        <div className="flex items-center ">
          {/* Un span contenedor para toda la métrica secundaria */}  
          <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
           5
            <span className="font-semibold"></span>
          </span>

          {/* Texto de Comparación (Estático) */}
          <span className="ml-2 text-xs text-gray-400"> En cola de despacho</span>
        </div>
      </div>


<div className="flex flex-col items-start p-3 w-60 bg-white rounded-2xl shadow-lg border border-gray-100">
        <h3 className="text-sm font-medium  text-gray-500">Entregas exitosas</h3>

        <div className="flex items-end mt-2">
          <span className="text-3xl font-sans text-slate-900">1150</span>
        </div>

        <div className="flex items-center ">
          {/* Un span contenedor para toda la métrica secundaria */}
          <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
           22.5
            
            <IconoActividad className="w-5 h-5" aria-hidden="true" />
            <span className="font-semibold"></span>
          </span>

          {/* Texto de Comparación (Estático) */}
          <span className="ml-2 text-xs text-gray-400"> vs. mes anterior</span>
        </div>
      </div>


<div className="flex flex-col items-start p-3 w-60 bg-white rounded-2xl shadow-lg border border-gray-100">
        <h3 className="text-sm font-medium  text-gray-500">Repartidores Disponibles</h3>

        <div className="flex items-end mt-2">
          <span className="text-3xl font-sans text-slate-900">18</span>
        </div>

        <div className="flex items-center ">
          <span className="ml-2 text-xs text-gray-400">De un total de:  </span>
          {/* Un span contenedor para toda la métrica secundaria */}
          <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
           30
            <span className="font-semibold"></span>
          </span>

          {/* Texto de Comparación (Estático) */}
          
        </div>
      </div>
    </div>
  );
};
export default Metrics;
