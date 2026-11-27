export default function Tarjeta({ as: Elemento = "div", children: contenido, className: clases = "", ...propiedades }) {
  return <Elemento className={`rounded-none border border-slate-200 bg-white shadow-none ${clases}`} {...propiedades}>{contenido}</Elemento>;
}
