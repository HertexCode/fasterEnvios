import { Link } from "react-router-dom";
import { IconoCheck } from "../../../components/iconos/index.jsx";
import { rutaIngresoRepartidor } from "../configuracion/contenidoHomeRepartidor.js";

const LlamadoAccionRepartidor = () => (
  <section className="bg-[#f2c400] px-5 py-16 sm:px-8">
    <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.2em] text-[#a64a16]">Tu siguiente paso</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">&Uacute;nete a quienes hacen que cada entrega llegue.</h2>
      </div>
      <Link to={rutaIngresoRepartidor} className="inline-flex shrink-0 items-center gap-3 bg-[#20231d] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#3a4032]">
        Unirme como repartidor <IconoCheck className="size-4" aria-hidden="true" />
      </Link>
    </div>
  </section>
);

export default LlamadoAccionRepartidor;
