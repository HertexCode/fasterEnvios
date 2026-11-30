import { Link } from "react-router-dom";
import useLogin from "../hooks/useLogin.jsx";

const LoginPage = ({ tipoCuenta = "cliente", rol = "CLIENT", rutaDespuesDeLogin = "/", alCambiarARegistro }) => {
  const { email, password, alerta, cargando, cambiarUsuario, iniciar } = useLogin({
    redirigirSiAutenticado: true,
    rolesPermitidos: [rol],
    rutaDespuesDeLogin,
  });

  return (
    <section className="w-full p-6 sm:p-9">
      <div className="mb-7">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Faster Envíos · {tipoCuenta}</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Inicia sesión</h1>
        <p className="mt-2 text-sm text-slate-500">Ingresa tus credenciales para continuar.</p>
      </div>

      {alerta && <div className="mb-5 border-l-4 border-red-500 bg-red-50 p-3 text-sm text-red-800" role="alert">{alerta}</div>}

      <form className="space-y-5" noValidate onSubmit={iniciar}>
        <label className="block text-sm font-medium text-slate-700" htmlFor={`correo-${rol}`}>
          Correo electrónico
          <input
            className="mt-2 w-full border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
            type="email" id={`correo-${rol}`} name="email" placeholder="tucorreo@ejemplo.com" value={email}
            required autoComplete="email" onChange={cambiarUsuario}
          />
        </label>
        <label className="block text-sm font-medium text-slate-700" htmlFor={`contrasena-${rol}`}>
          Contraseña
          <input
            className="mt-2 w-full border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
            type="password" id={`contrasena-${rol}`} name="password" placeholder="Tu contraseña" value={password}
            required autoComplete="current-password" onChange={cambiarUsuario}
          />
        </label>

        <div className="flex items-center justify-between gap-3 text-sm">
          <label className="flex items-center gap-2 text-slate-600">
            <input type="checkbox" name="remember" className="size-4 accent-emerald-700" />
            Recordarme
          </label>
          <a href="#recuperar-contrasena" className="font-medium text-emerald-800 hover:text-emerald-950">¿Olvidaste tu contraseña?</a>
        </div>

        <button
          type="submit" disabled={cargando}
          className="relative w-full bg-emerald-800 px-5 py-3.5 font-semibold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {cargando ? "Ingresando…" : "Iniciar sesión"}
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-600">
        ¿Aún no tienes cuenta?{" "}
        <button type="button" onClick={alCambiarARegistro} className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950">
          Regístrate
        </button>
      </p>

      {tipoCuenta === "cliente" && (
        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-200 pt-5 text-xs text-slate-500">
          <Link className="hover:text-emerald-800" to="/repartidor/login">Acceso repartidor</Link>
          <Link className="hover:text-emerald-800" to="/aliado/login">Acceso aliado</Link>
        </div>
      )}
    </section>
  );
};

export default LoginPage;
