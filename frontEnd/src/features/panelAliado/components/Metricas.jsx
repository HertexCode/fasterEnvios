import { Truck } from "lucide-react";
import Tarjeta from "../../../components/Tarjeta.jsx";

const metricas = [
  { titulo: "Envíos activos", valor: "120", cambio: "12", detalle: "vs. ayer" },
  { titulo: "Paquetes pendientes", valor: "34", cambio: "5", detalle: "En cola de despacho" },
  { titulo: "Entregas exitosas", valor: "1150", cambio: "22.5%", detalle: "vs. mes anterior" },
  { titulo: "Repartidores disponibles", valor: "18", cambio: "30", detalle: "De un total de" },
];

export default function Metricas() {
  return <section aria-label="Resumen de actividad" className="grid w-full grid-cols-1 gap-4 py-5 sm:grid-cols-2 xl:grid-cols-4">{metricas.map((metrica) => <Tarjeta key={metrica.titulo} className="p-4"><h3 className="text-sm font-medium text-slate-500">{metrica.titulo}</h3><p className="mt-2 text-3xl text-slate-900">{metrica.valor}</p><div className="mt-3 flex items-center gap-2"><span className="inline-flex items-center gap-1 border-l-2 border-emerald-700 px-2 py-0.5 font-mono text-xs font-bold text-emerald-800"><Truck size={14} />{metrica.cambio}</span><span className="text-xs text-slate-400">{metrica.detalle}</span></div></Tarjeta>)}</section>;
}
