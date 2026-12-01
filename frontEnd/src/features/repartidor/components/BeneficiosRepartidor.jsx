import { beneficiosRepartidor } from "../configuracion/contenidoHomeRepartidor.js";

const BeneficiosRepartidor = () => (
  <section id="ventajas" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.2em] text-[#a64a16]">Ser parte de la ruta</p>
        <h2 className="mt-4 max-w-sm text-4xl font-black leading-tight tracking-tight sm:text-5xl">Un trabajo que se mueve contigo.</h2>
      </div>
      <div className="grid gap-y-8 sm:grid-cols-2 sm:gap-y-0">
        {beneficiosRepartidor.map((beneficio, indice) => {
          const IconoBeneficio = beneficio.icono;
          return (
            <article key={beneficio.titulo} className={`border-l-2 border-[#f2c400] px-6 py-2 ${indice === 0 ? "sm:pb-8" : ""} ${indice === 1 ? "sm:pt-2" : ""}`}>
              <IconoBeneficio className="size-6 text-[#a64a16]" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-bold">{beneficio.titulo}</h3>
              <p className="mt-3 text-sm leading-6 text-[#62665d]">{beneficio.texto}</p>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default BeneficiosRepartidor;
