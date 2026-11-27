import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function CampoFormulario({ identificador, nombreCampo, etiqueta, tipoCampo = "text", valor, alCambiar, marcador = etiqueta, Icono, autocompletado = "off" }) {
  const [mostrar, guardarMostrar] = useState(false);
  const tipoVisible = tipoCampo === "password" && mostrar ? "text" : tipoCampo;
  return <label htmlFor={identificador} className="block text-sm font-semibold text-slate-700">{etiqueta}<span className="relative mt-1.5 block">{Icono && <Icono size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />}<input id={identificador} name={nombreCampo} type={tipoVisible} required autoComplete={autocompletado} value={valor} onChange={alCambiar} placeholder={marcador} className={`w-full rounded-none rounded-none border-x-0 border-t-0 border-b-2 border-slate-300 py-3 ${Icono ? "pl-10" : "pl-4"} ${tipoCampo === "password" ? "pr-10" : "pr-4"} font-normal outline-none transition focus:border-emerald-600 focus:ring-0`} />{tipoCampo === "password" && <button type="button" onClick={() => guardarMostrar(!mostrar)} aria-label={mostrar ? "Ocultar contraseña" : "Mostrar contraseña"} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700">{mostrar ? <EyeOff size={17} /> : <Eye size={17} />}</button>}</span></label>;
}
