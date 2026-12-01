import { fotosGaleriaRepartidor } from "../configuracion/contenidoHomeRepartidor.js";
import useRespaldoImagenRepartidor from "../hooks/useRespaldoImagenRepartidor.jsx";

const GaleriaRepartidor = () => {
  const { manejarFalloImagen } = useRespaldoImagenRepartidor();

  return (
  <section className="bg-white py-16 sm:py-20">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#a64a16]">En la calle, en ruta, en equipo</p>
          <h2 className="mt-3 max-w-xl text-3xl font-black tracking-tight sm:text-4xl">Cada entrega empieza con alguien como t&uacute;.</h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-[#62665d]">Distintas formas de moverse, una misma meta: hacer llegar cada paquete.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {fotosGaleriaRepartidor.map((foto) => (
          <figure key={foto.fuente} data-contenedor-imagen className="group relative overflow-hidden bg-[#f5f4ee]">
            <img
              src={foto.url}
              alt={foto.textoAlternativo}
              onError={manejarFalloImagen}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
            <figcaption className="flex items-center justify-between gap-2 px-3 py-2 text-[11px] text-[#62665d]">
              <span data-credito-foto>{foto.credito}</span>
              <a data-fuente-foto href={foto.fuente} target="_blank" rel="noreferrer" className="shrink-0 underline underline-offset-2 hover:text-[#a64a16]">Ver en Unsplash</a>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
  );
};

export default GaleriaRepartidor;
