import { preguntasRepartidor } from "../configuracion/contenidoHomeRepartidor.js";

const PreguntasRepartidor = () => (
  <section id="preguntas" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
    <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.2em] text-[#a64a16]">Antes de arrancar</p>
        <h2 className="mt-4 text-4xl font-black tracking-tight">Preguntas frecuentes</h2>
      </div>
      <div className="divide-y divide-black/15 border-y border-black/15">
        {preguntasRepartidor.map((item) => (
          <details key={item.pregunta} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
              {item.pregunta}<span className="text-xl text-[#a64a16] transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#62665d]">{item.respuesta}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default PreguntasRepartidor;
