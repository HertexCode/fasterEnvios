import { Link } from "react-router-dom";
import { IconoAbrirEnlace } from "../../../components/iconos/index.jsx";
import { pasosIngresoRepartidor, rutaIngresoRepartidor } from "../configuracion/contenidoHomeRepartidor.js";

const PasosIngresoRepartidor = () => (
  <section id="como-unirte" className="bg-[#20231d] text-white">
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#f2c400]">Tres pasos para comenzar</p>
          <h2 className="mt-4 max-w-xl text-4xl font-black leading-tight tracking-tight sm:text-5xl">Convierte las ganas en movimiento.</h2>
        </div>
        <Link to={rutaIngresoRepartidor} className="inline-flex w-fit items-center gap-3 border border-[#f2c400] px-5 py-3 text-sm font-bold text-[#f2c400] transition hover:bg-[#f2c400] hover:text-[#20231d]">
          Empezar el tr&aacute;mite <IconoAbrirEnlace className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-14 grid border-t border-white/20 sm:grid-cols-2 lg:grid-cols-3">
        {pasosIngresoRepartidor.map((paso) => (
          <article key={paso.numero} className="border-b border-white/20 py-7 lg:border-b-0 lg:border-r lg:px-7 lg:first:pl-0 lg:last:border-r-0">
            <span className="text-sm font-black text-[#f2c400]">{paso.numero}</span>
            <h3 className="mt-5 text-2xl font-bold">{paso.titulo}</h3>
            <p className="mt-3 max-w-xs text-sm leading-6 text-white/65">{paso.texto}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default PasosIngresoRepartidor;
