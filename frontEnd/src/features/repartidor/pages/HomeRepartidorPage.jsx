import EncabezadoRepartidor from "../components/EncabezadoRepartidor.jsx";
import PortadaRepartidor from "../components/HeroRepartidor.jsx";
import BeneficiosRepartidor from "../components/BeneficiosRepartidor.jsx";
import GaleriaRepartidor from "../components/GaleriaRepartidor.jsx";
import PasosIngresoRepartidor from "../components/PasosIngresoRepartidor.jsx";
import PreguntasRepartidor from "../components/PreguntasRepartidor.jsx";
import LlamadoAccionRepartidor from "../components/LlamadoAccionRepartidor.jsx";
import PieRepartidor from "../components/PieRepartidor.jsx";

const PaginaInicioRepartidor = () => (
  <div className="min-h-screen bg-[#f5f4ee] font-sans text-[#20231d]">
    <EncabezadoRepartidor />
    <main>
      <PortadaRepartidor />
      <BeneficiosRepartidor />
      <GaleriaRepartidor />
      <PasosIngresoRepartidor />
      <PreguntasRepartidor />
      <LlamadoAccionRepartidor />
    </main>
    <PieRepartidor />
  </div>
);

export default PaginaInicioRepartidor;
