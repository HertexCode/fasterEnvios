import { Link } from "react-router-dom";
import { anioActual, rutaIngresoRepartidor } from "../configuracion/contenidoHomeRepartidor.js";

const PieRepartidor = () => (
  <footer className="bg-[#20231d] px-5 py-7 text-white sm:px-8">
    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-xs text-white/65 sm:flex-row sm:items-center">
      <span>&copy; {anioActual} Faster Env&iacute;os &middot; Comunidad repartidora</span>
      <div className="flex gap-5">
        <Link to="/" className="transition hover:text-white">Sitio principal</Link>
        <Link to={rutaIngresoRepartidor} className="transition hover:text-white">Acceso repartidores</Link>
      </div>
    </div>
  </footer>
);

export default PieRepartidor;
