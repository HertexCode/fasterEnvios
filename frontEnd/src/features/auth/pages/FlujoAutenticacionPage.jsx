import { Link } from "react-router-dom";
import LoginPage from "./LoginPage.jsx";
import RegisterPage from "./RegisterPage.jsx";
import useFlujoAutenticacion from "../hooks/useFlujoAutenticacion.jsx";

const FlujoAutenticacionPage = ({ tipoCuenta = "cliente", rol = "CLIENT", rutaDespuesDeLogin = "/" }) => {
  const { esRegistro, cambiarVista } = useFlujoAutenticacion(tipoCuenta);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f2f5f0] px-3 py-4 sm:px-6 sm:py-8">
      <div className="relative h-[min(860px,calc(100vh-2rem))] min-h-[680px] w-full max-w-5xl overflow-hidden border border-emerald-950/10 bg-white shadow-[0_24px_80px_-44px_rgba(6,78,59,0.45)] max-md:min-h-[720px]">
        <div className={`absolute inset-y-0 left-0 z-20 w-1/2 transition-transform duration-700 ease-[cubic-bezier(.22,.8,.25,1)] max-md:w-full ${esRegistro ? "translate-x-full max-md:translate-x-0" : "translate-x-0"}`}>
          <div className={`absolute inset-0 h-full overflow-y-auto transition-all duration-500 ${esRegistro ? "pointer-events-none invisible translate-x-5 opacity-0" : "translate-x-0 opacity-100"}`} aria-hidden={esRegistro}>
            <LoginPage tipoCuenta={tipoCuenta} rol={rol} rutaDespuesDeLogin={rutaDespuesDeLogin} alCambiarARegistro={() => cambiarVista(true)} />
          </div>
          <div className={`absolute inset-0 h-full overflow-y-auto transition-all duration-500 ${esRegistro ? "translate-x-0 opacity-100" : "pointer-events-none invisible -translate-x-5 opacity-0"}`} aria-hidden={!esRegistro}>
            <RegisterPage tipoCuenta={tipoCuenta} rol={rol} alCambiarALogin={() => cambiarVista(false)} />
          </div>
        </div>

        <aside className={`absolute inset-y-0 left-1/2 z-10 flex w-1/2 flex-col justify-between overflow-hidden bg-emerald-900 p-8 text-white transition-transform duration-700 ease-[cubic-bezier(.22,.8,.25,1)] sm:p-12 max-md:hidden ${esRegistro ? "-translate-x-full" : "translate-x-0"}`}>
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full border border-emerald-100/15" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-36 -left-20 size-96 rounded-full border border-emerald-100/15" />
          <Link to="/" className="relative z-10 w-fit text-sm font-bold tracking-[0.2em] text-emerald-100">FASTER ENVÍOS</Link>

          <div className="relative z-10 max-w-sm">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">{tipoCuenta === "cliente" ? "Todo llega" : "En movimiento"}</p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight">{esRegistro ? "Qué bueno tenerte en ruta." : "Tus envíos, bajo control."}</h2>
            <p className="mt-5 max-w-xs text-sm leading-6 text-emerald-100/75">
              {esRegistro ? "Crea tu cuenta y encuentra una forma más sencilla de gestionar tus envíos." : "Accede a tu cuenta para consultar y gestionar tus envíos desde un mismo lugar."}
            </p>
          </div>

          <button type="button" onClick={() => cambiarVista(!esRegistro)} className="relative z-10 w-fit border border-emerald-100/40 px-5 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10">
            {esRegistro ? "Ya tengo una cuenta · Iniciar sesión" : "¿Eres nuevo? · Crear cuenta"}
          </button>
        </aside>
      </div>
    </main>
  );
};

export default FlujoAutenticacionPage;
