import { Link } from "react-router-dom";
import FormularioInicioSesion from "./LoginPage.jsx";
import FormularioRegistro from "./RegisterPage.jsx";
import useFlujoAutenticacion from "../hooks/useFlujoAutenticacion.jsx";
import { temasAutenticacion } from "../configuracion/temasAutenticacion.js";

const FlujoAutenticacionPage = ({ tipoCuenta = "cliente", rol = "CLIENT", rutaDespuesDeLogin = tipoCuenta === "repartidor" ? "/repartidor" : "/" }) => {
  const { esRegistro, cambiarVista } = useFlujoAutenticacion(tipoCuenta);
  const tema = temasAutenticacion[tipoCuenta] ?? temasAutenticacion.cliente;

  return (
    <main className={`flex min-h-screen items-center justify-center px-3 py-4 sm:px-6 sm:py-8 ${tema.fondoLienzo}`}>
      <div className="relative h-[min(860px,calc(100vh-2rem))] min-h-[680px] w-full max-w-5xl overflow-hidden border border-black/10 bg-white shadow-[0_24px_80px_-44px_rgba(6,78,59,0.45)] max-lg:min-h-[720px]">
        <div className={`absolute inset-y-0 left-0 z-20 w-full transition-transform duration-700 ease-[cubic-bezier(.22,.8,.25,1)] lg:w-1/2 ${esRegistro ? "lg:translate-x-full" : "translate-x-0"}`}>
          <div className={`absolute inset-0 h-full overflow-y-auto transition-all duration-500 ${esRegistro ? "pointer-events-none invisible translate-x-5 opacity-0" : "translate-x-0 opacity-100"}`} aria-hidden={esRegistro}>
            <FormularioInicioSesion tipoCuenta={tipoCuenta} rol={rol} rutaDespuesDeLogin={rutaDespuesDeLogin} alCambiarARegistro={() => cambiarVista(true)} />
          </div>
          <div className={`absolute inset-0 h-full overflow-y-auto transition-all duration-500 ${esRegistro ? "translate-x-0 opacity-100" : "pointer-events-none invisible -translate-x-5 opacity-0"}`} aria-hidden={!esRegistro}>
            <FormularioRegistro tipoCuenta={tipoCuenta} rol={rol} alCambiarALogin={() => cambiarVista(false)} />
          </div>
        </div>

        <aside className={`absolute inset-y-0 left-1/2 z-10 hidden w-1/2 flex-col justify-between overflow-hidden p-8 transition-transform duration-700 ease-[cubic-bezier(.22,.8,.25,1)] lg:flex sm:p-12 ${tema.panel} ${tema.textoPanel} ${esRegistro ? "-translate-x-full" : "translate-x-0"}`}>
          <div aria-hidden="true" className={`pointer-events-none absolute -right-24 -top-24 size-80 rounded-full border ${tema.bordePanel}`} />
          <div aria-hidden="true" className={`pointer-events-none absolute -bottom-36 -left-20 size-96 rounded-full border ${tema.bordePanel}`} />
          <Link to={tema.rutaInicio} className={`relative z-10 w-fit text-sm font-bold tracking-[0.2em] ${tema.detallePanel}`}>FASTER ENV&Iacute;OS</Link>

          <div className="relative z-10 max-w-sm">
            <p className={`mb-4 text-xs font-bold uppercase tracking-[0.2em] ${tema.detallePanel}`}>{tipoCuenta === "cliente" ? "Todo llega" : "En movimiento"}</p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight">{esRegistro ? "Qu\u00e9 bueno tenerte en ruta." : "Tus env\u00edos, bajo control."}</h2>
            <p className="mt-5 max-w-xs text-sm leading-6 opacity-80">
              {esRegistro ? "Crea tu cuenta y encuentra una forma m\u00e1s sencilla de gestionar tus env\u00edos." : "Accede a tu cuenta para consultar y gestionar tus env\u00edos desde un mismo lugar."}
            </p>
          </div>

          <button type="button" onClick={() => cambiarVista(!esRegistro)} className={`relative z-10 w-fit border px-5 py-3 text-sm font-semibold transition hover:bg-white/10 ${tema.bordePanel}`}>
            {esRegistro ? "Ya tengo una cuenta \u00b7 Iniciar sesi\u00f3n" : "\u00bfEres nuevo? \u00b7 Crear cuenta"}
          </button>
        </aside>
      </div>
    </main>
  );
};

export default FlujoAutenticacionPage;
