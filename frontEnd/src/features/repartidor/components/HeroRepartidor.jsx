import { Link } from "react-router-dom";
import { IconoAbrirEnlace, IconoCamion, IconoReloj, IconoUbicacion } from "../../../components/iconos/index.jsx";
import { fotosRepartidor, rutaIngresoRepartidor } from "../configuracion/contenidoHomeRepartidor.js";
import useRespaldoImagenRepartidor from "../hooks/useRespaldoImagenRepartidor.jsx";

const fotoPortada = fotosRepartidor[0];

const PortadaRepartidor = () => {
  const { manejarFalloImagen } = useRespaldoImagenRepartidor();

  return (
  <section className="relative isolate overflow-hidden bg-[#f2c400]">
    <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:min-h-[590px] lg:grid-cols-[1.02fr_0.98fr] lg:py-20">
      <div className="relative z-10 max-w-2xl">
        <p className="mb-6 flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em]">
          <span className="inline-block h-2 w-2 bg-[#a64a16]" /> Una ruta para crecer
        </p>
        <h1 className="max-w-xl text-5xl font-black leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
          Haz que cada d&iacute;a <span className="text-[#a64a16]">cuente.</span>
        </h1>
        <p className="mt-7 max-w-lg text-lg leading-7 text-[#342d12]">
          S&uacute;mate como socio conductor o socio repartidor de Faster Env&iacute;os y lleva tus ganas de avanzar por nuevas rutas.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Link to={rutaIngresoRepartidor} className="inline-flex items-center gap-3 bg-[#20231d] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#3a4032]">
            Quiero ser socio <IconoAbrirEnlace className="size-4" aria-hidden="true" />
          </Link>
          <a href="#como-unirte" className="px-2 py-3 text-sm font-bold underline decoration-[#a64a16] decoration-2 underline-offset-4 hover:text-[#a64a16]">Conoce el proceso</a>
        </div>
        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-black/20 pt-5 text-sm font-semibold">
          <span className="inline-flex items-center gap-2"><IconoReloj className="size-4" /> Organiza tu jornada</span>
          <span className="inline-flex items-center gap-2"><IconoUbicacion className="size-4" /> Recorre nuevas rutas</span>
        </div>
      </div>
      <div data-contenedor-imagen className="relative mt-5 min-h-[320px] lg:mt-0 lg:min-h-[480px]">
        <div className="absolute -right-10 top-8 h-[85%] w-[85%] border-[14px] border-[#20231d] sm:right-0" />
        <img src={fotoPortada.url} alt={fotoPortada.textoAlternativo} onError={manejarFalloImagen} className="absolute inset-0 h-full w-[92%] object-cover object-center grayscale-[15%]" fetchPriority="high" />
        <span data-credito-foto className="absolute bottom-2 left-2 z-10 bg-black/60 px-2 py-1 text-[10px] text-white">Foto: {fotoPortada.credito}</span>
        <a data-fuente-foto href={fotoPortada.fuente} target="_blank" rel="noreferrer" className="absolute bottom-2 right-2 z-10 bg-black/60 px-2 py-1 text-[10px] text-white underline underline-offset-2">Fuente</a>
        <div className="absolute bottom-0 right-0 max-w-[230px] bg-[#a64a16] p-5 text-white sm:bottom-8 sm:right-2">
          <IconoCamion className="mb-5 size-7" aria-hidden="true" />
          <p className="text-xl font-bold leading-tight">Tu pr&oacute;ximo recorrido empieza aqu&iacute;.</p>
        </div>
        <span aria-hidden="true" className="absolute -left-4 top-10 h-16 w-16 border-[10px] border-[#f5f4ee]" />
      </div>
    </div>
    <div aria-hidden="true" className="absolute -bottom-24 -left-24 size-64 rounded-full border-[28px] border-[#20231d]/[0.06]" />
  </section>
  );
};

export default PortadaRepartidor;
