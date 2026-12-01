import { Link } from "react-router-dom";
import useLogin from "../hooks/useLogin.jsx";
import { temasAutenticacion } from "../configuracion/temasAutenticacion.js";

const FormularioInicioSesion = ({ tipoCuenta = "cliente", rol = "CLIENT", rutaDespuesDeLogin = "/", alCambiarARegistro }) => {
  const tema = temasAutenticacion[tipoCuenta] ?? temasAutenticacion.cliente;
  const { email, password, alerta, cargando, cambiarUsuario, iniciar } = useLogin({
    redirigirSiAutenticado: true,
    rolesPermitidos: [rol],
    rutaDespuesDeLogin,
  });

  return (
    <section className="w-full p-6 sm:p-9" style={{ "--color-acento": tema.colorAcento }}>
      <div className="mb-7">
        <p className={`mb-2 text-xs font-bold uppercase tracking-[0.18em] ${tema.textoAcento}`}>Faster Env&iacute;os &middot; {tipoCuenta}</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Inicia sesi&oacute;n</h1>
        <p className="mt-2 text-sm text-slate-500">Ingresa tus credenciales para continuar.</p>
      </div>

      {alerta && <div className="mb-5 border-l-4 border-red-500 bg-red-50 p-3 text-sm text-red-800" role="alert">{alerta}</div>}

      <form className="space-y-5" noValidate onSubmit={iniciar}>
        <label className="block text-sm font-medium text-slate-700" htmlFor={`correo-${rol}`}>
          Correo electr&oacute;nico
          <input
            className={`mt-2 w-full border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:ring-2 ${tema.bordeEntrada}`}
            type="email" id={`correo-${rol}`} name="email" placeholder="tucorreo@ejemplo.com" value={email}
            required autoComplete="email" onChange={cambiarUsuario}
          />
        </label>
        <label className="block text-sm font-medium text-slate-700" htmlFor={`contrasena-${rol}`}>
          Contrase&ntilde;a
          <input
            className={`mt-2 w-full border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:ring-2 ${tema.bordeEntrada}`}
            type="password" id={`contrasena-${rol}`} name="password" placeholder="Tu contrase&ntilde;a" value={password}
            required autoComplete="current-password" onChange={cambiarUsuario}
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <label className="flex items-center gap-2 text-slate-600">
            <input type="checkbox" name="remember" className="size-4 accent-[var(--color-acento)]" />
            Recordarme
          </label>
          <a href="#recuperar-contrasena" className={`font-medium ${tema.enlace}`}>&iquest;Olvidaste tu contrase&ntilde;a?</a>
        </div>

        <button type="submit" disabled={cargando} className={`relative w-full px-5 py-3.5 font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${tema.boton}`}>
          {cargando ? "Ingresando..." : "Iniciar sesi\u00f3n"}
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-600">
        &iquest;A&uacute;n no tienes cuenta?{" "}
        <button type="button" onClick={alCambiarARegistro} className={`font-semibold underline decoration-current underline-offset-4 ${tema.enlace}`}>
          Reg&iacute;strate
        </button>
      </p>

      <Link to={tema.rutaInicio} className={`mt-6 inline-flex border border-current px-4 py-2.5 text-sm font-semibold transition ${tema.enlace}`}>
        Volver al inicio
      </Link>

      {tipoCuenta === "cliente" && (
        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-200 pt-5 text-xs text-slate-500">
          <Link className="hover:text-emerald-800" to="/repartidor/login">Acceso repartidor</Link>
          <Link className="hover:text-emerald-800" to="/aliado/login">Acceso aliado</Link>
        </div>
      )}
    </section>
  );
};

export default FormularioInicioSesion;
