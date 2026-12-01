import { Link } from "react-router-dom";
import LogoAguila from "../../../assets/Logo-aguila.png";
import { rutaIngresoRepartidor } from "../configuracion/contenidoHomeRepartidor.js";

const EncabezadoRepartidor = () => (
  <header className="border-b border-black/10 bg-[#f5f4ee]">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
      <Link to="/repartidor" aria-label="Faster Env&iacute;os para repartidores" className="flex items-center gap-3">
        <img src={LogoAguila} alt="Faster Env&iacute;os" className="h-11 w-auto object-contain" />
        <span className="hidden border-l border-black/20 pl-3 text-xs font-bold uppercase tracking-[0.14em] sm:block">Comunidad repartidora</span>
      </Link>
      <nav className="hidden items-center gap-8 text-sm font-semibold md:flex" aria-label="Navegaci&oacute;n de repartidores">
        <a href="#ventajas" className="transition hover:text-[#a64a16]">Ventajas</a>
        <a href="#como-unirte" className="transition hover:text-[#a64a16]">C&oacute;mo unirte</a>
        <a href="#preguntas" className="transition hover:text-[#a64a16]">Preguntas</a>
      </nav>
      <Link to={rutaIngresoRepartidor} className="border border-[#20231d] px-4 py-2.5 text-sm font-bold transition hover:bg-[#20231d] hover:text-white">
        Iniciar sesi&oacute;n
      </Link>
    </div>
  </header>
);

export default EncabezadoRepartidor;
