const variantes = {
  principal: "bg-emerald-700 text-white hover:bg-emerald-800",
  peligro: "bg-red-700 text-white hover:bg-red-800",
  informacion: "bg-blue-700 text-white hover:bg-blue-800",
  neutro: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
  transparente: "border border-current bg-transparent text-current hover:bg-white/10",
};

export default function Boton({ children: contenido, variante = "principal", className: clases = "", type: tipo = "button", ...propiedades }) {
  return <button type={tipo} className={`inline-flex items-center justify-center gap-2 rounded-none px-4 py-3 uppercase tracking-wide font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${variantes[variante] || ""} ${clases}`} {...propiedades}>{contenido}</button>;
}
