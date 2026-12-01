import { Link } from "react-router-dom";
import LogoAguila from "../../../assets/Logo-aguila.png";
import { IconoCandado, IconoCorreo, IconoEscudo, IconoFlechaIzquierda } from "../../../components/iconos/index.jsx";
import useLogin from "../hooks/useLogin.jsx";

const LoginAliadoPage = () => {
  const { email, password, alerta, cargando, cambiarUsuario, iniciar } = useLogin({
    redirigirSiAutenticado: true,
    rolesPermitidos: ["ALIADO"],
    rutaDespuesDeLogin: "/dashboard-aliado",
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f1f5f2] px-4 py-6 sm:px-8 sm:py-10">
      <div className="grid min-h-[620px] w-full max-w-5xl overflow-hidden border border-emerald-950/10 bg-white shadow-[0_24px_70px_-42px_rgba(6,78,59,0.4)] lg:grid-cols-2">
        <section className="relative hidden overflow-hidden bg-emerald-900 p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full border border-emerald-100/20" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 size-96 rounded-full border border-emerald-100/15" />

          <Link to="/" className="relative z-10 flex w-fit items-center gap-3">
            <img src={LogoAguila} alt="" className="h-12 w-auto object-contain brightness-0 invert" />
            <span className="text-sm font-black tracking-[0.18em]">FASTER ENV&Iacute;OS</span>
          </Link>

          <div className="relative z-10 max-w-md">
            <span className="mb-5 inline-flex items-center gap-2 border border-emerald-100/30 px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-emerald-100">
              <IconoEscudo className="size-4" aria-hidden="true" /> Portal de aliados
            </span>
            <h1 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">La operación de tu negocio, en un solo lugar.</h1>
            <p className="mt-5 max-w-sm text-sm leading-6 text-emerald-100/75">
              Ingresa con las credenciales asignadas para consultar tu panel de Faster Envíos.
            </p>
          </div>

          <p className="relative z-10 text-xs text-emerald-100/60">Acceso habilitado para cuentas aliadas.</p>
        </section>

        <section className="flex flex-col justify-center px-6 py-8 sm:px-12 lg:px-10 xl:px-16" aria-labelledby="titulo-login-aliado">
          <Link to="/" className="mb-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950 lg:hidden">
            <img src={LogoAguila} alt="" className="h-9 w-auto object-contain" /> Faster Envíos
          </Link>

          <div className="mb-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Área de socios comerciales</p>
            <h2 id="titulo-login-aliado" className="text-3xl font-bold tracking-tight text-slate-900">Iniciar sesión</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">Accede al panel de tu cuenta de aliado.</p>
          </div>

          {alerta && <div className="mb-6 border-l-4 border-red-500 bg-red-50 p-3 text-sm text-red-800" role="alert">{alerta}</div>}

          <form className="space-y-5" noValidate onSubmit={iniciar}>
            <label className="block text-sm font-semibold text-slate-700" htmlFor="correo-aliado">
              Correo electrónico
              <span className="relative mt-2 block">
                <IconoCorreo className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  id="correo-aliado"
                  type="email"
                  name="email"
                  value={email}
                  onChange={cambiarUsuario}
                  placeholder="correo@empresa.com"
                  autoComplete="username"
                  required
                  className="w-full border border-slate-300 bg-white py-3 pl-10 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
                />
              </span>
            </label>

            <label className="block text-sm font-semibold text-slate-700" htmlFor="contrasena-aliado">
              Contraseña
              <span className="relative mt-2 block">
                <IconoCandado className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  id="contrasena-aliado"
                  type="password"
                  name="password"
                  value={password}
                  onChange={cambiarUsuario}
                  placeholder="Ingresa tu contraseña"
                  autoComplete="current-password"
                  required
                  className="w-full border border-slate-300 bg-white py-3 pl-10 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
                />
              </span>
            </label>

            <button type="submit" disabled={cargando} className="w-full bg-emerald-800 px-5 py-3.5 font-semibold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60">
              {cargando ? "Validando acceso..." : "Entrar al panel"}
            </button>
          </form>

          <p className="mt-6 border-l-2 border-emerald-700/30 pl-3 text-xs leading-5 text-slate-500">
            Este portal no permite crear cuentas. Si necesitas acceso, solicítalo a tu contacto de Faster Envíos.
          </p>

          <Link to="/" className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-emerald-800">
            <IconoFlechaIzquierda className="size-4" aria-hidden="true" /> Volver al inicio
          </Link>
        </section>
      </div>
    </main>
  );
};

export default LoginAliadoPage;
