import { ArrowLeft, IdCard, LockKeyhole, Mail, MapPin, Phone, Truck, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { configurarToken, iniciarSesion as autenticarUsuario, registrarUsuario } from "../../../api/autenticacionApi.js";
import usarAutenticacion from "../hooks/usarAutenticacion.jsx";
import Boton from "../../../components/Boton.jsx";
import CampoFormulario from "../../../components/CampoFormulario.jsx";

const camposRegistro = [
  ["name", "Nombre", "text", UserRound], ["lastName", "Apellidos", "text", UserRound],
  ["city", "Ciudad", "text", MapPin], ["phoneNumber", "Celular", "tel", Phone],
  ["identityDocument", "Cédula", "text", IdCard], ["cedulaConfirmation", "Confirmar cédula", "text", IdCard],
  ["email", "Correo electrónico", "email", Mail], ["emailConfirmation", "Confirmar correo", "email", Mail],
  ["password", "Contraseña", "password", LockKeyhole], ["passwordConfirmation", "Confirmar contraseña", "password", LockKeyhole],
];
const usuarioInicial = Object.fromEntries([...camposRegistro, ["correoAcceso", ""], ["claveAcceso", ""]].map(([nombre]) => [nombre, ""]));

export default function Autenticacion() {
  const navegar = useNavigate();
  const ubicacion = useLocation();
  const esRegistro = ubicacion.pathname === "/register";
  const { autenticacion, guardarAutenticacion } = usarAutenticacion();
  const [usuario, guardarUsuario] = useState(usuarioInicial);
  const [alerta, guardarAlerta] = useState("");
  const [cargando, guardarCargando] = useState(false);
  useEffect(() => { if (autenticacion?.id) navegar("/dashboard-aliado"); }, [autenticacion, navegar]);
  const actualizarCampo = (evento) => guardarUsuario((actual) => ({ ...actual, [evento.target.name]: evento.target.value }));
  const iniciarSesion = async (evento) => {
    evento.preventDefault(); guardarAlerta("");
    if (!usuario.correoAcceso.trim() || !usuario.claveAcceso.trim()) return guardarAlerta("Completa tu correo y contraseña para continuar.");
    if (usuario.claveAcceso.length < 6) return guardarAlerta("La contraseña debe tener al menos 6 caracteres.");
    guardarCargando(true);
    try {
      const datosRespuesta = await autenticarUsuario({ email: usuario.correoAcceso, password: usuario.claveAcceso });
      localStorage.setItem("token", datosRespuesta.token); configurarToken(datosRespuesta.token); guardarAutenticacion(datosRespuesta.user || {}); navegar("/dashboard-aliado");
    } catch (error) { guardarAlerta(error.response?.data?.msg || error.response?.data?.message || "No fue posible iniciar sesión. Inténtalo de nuevo."); }
    finally { guardarCargando(false); }
  };
  const registrar = async (evento) => {
    evento.preventDefault(); guardarAlerta("");
    if (Object.values(usuario).slice(0, camposRegistro.length).some((valor) => !valor.trim())) return guardarAlerta("Completa todos los campos para crear tu cuenta.");
    if (usuario.password.length < 6) return guardarAlerta("La contraseña debe tener al menos 6 caracteres.");
    if (usuario.password !== usuario.passwordConfirmation) return guardarAlerta("Las contraseñas no coinciden.");
    if (usuario.email.toLowerCase() !== usuario.emailConfirmation.toLowerCase()) return guardarAlerta("Los correos no coinciden.");
    if (usuario.identityDocument !== usuario.cedulaConfirmation) return guardarAlerta("Las cédulas no coinciden.");
    guardarCargando(true);
    try {
      const datosRegistro = Object.fromEntries(camposRegistro.map(([nombre]) => [nombre, usuario[nombre]]));
      const datosRespuesta = await registrarUsuario(datosRegistro);
      if (datosRespuesta.token) localStorage.setItem("token", datosRespuesta.token);
      guardarUsuario((actual) => ({ ...actual, correoAcceso: actual.email, claveAcceso: actual.password }));
      guardarAlerta("Tu cuenta se creó correctamente. Ya puedes iniciar sesión.");
      navegar("/login", { replace: true, state: { mensaje: "Tu cuenta se creó correctamente. Inicia sesión para continuar." } });
    } catch (error) { guardarAlerta(error.response?.data?.msg || error.response?.data?.message || "No fue posible crear la cuenta. Inténtalo de nuevo."); }
    finally { guardarCargando(false); }
  };
  const cambiarVista = (registro) => { guardarAlerta(""); navegar(registro ? "/register" : "/login"); };
  const panelLateral = `absolute inset-y-0 left-1/2 z-10 hidden w-1/2 flex-col justify-between bg-emerald-800 p-10 text-white shadow-none transition-transform duration-700 ease-in-out md:flex ${esRegistro ? "-translate-x-full rounded-l-3xl" : "translate-x-0 rounded-r-3xl"}`;
  return <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8 sm:py-12"><div className="relative grid min-h-[640px] w-full max-w-6xl overflow-hidden rounded-none bg-white shadow-none md:grid-cols-2">
    <section aria-hidden={esRegistro} className={`p-6 transition-all duration-500 sm:p-10 lg:p-14 ${esRegistro ? "hidden md:block md:translate-x-[-8%] md:opacity-0 md:pointer-events-none" : "block opacity-100"}`}><Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-emerald-800"><ArrowLeft size={16} /> Volver al inicio</Link><div className="mt-8"><p className="text-sm font-bold uppercase tracking-[.18em] text-emerald-700">Bienvenido</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Inicia sesión</h1><p className="mt-2 text-sm leading-6 text-slate-500">Ingresa tus datos para continuar a tu cuenta.</p></div>{ubicacion.state?.mensaje && <p role="status" className="mt-5 rounded-none border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{ubicacion.state.mensaje}</p>}{alerta && !esRegistro && <p role="alert" className="mt-5 rounded-none border border-red-200 bg-red-50 p-3 text-sm text-red-700">{alerta}</p>}<form className="mt-6 space-y-5" onSubmit={iniciarSesion}><CampoFormulario identificador="correo-acceso" nombreCampo="correoAcceso" etiqueta="Correo electrónico" tipoCampo="email" Icono={Mail} valor={usuario.correoAcceso} alCambiar={actualizarCampo} autocompletado="email" /><CampoFormulario identificador="clave-acceso" nombreCampo="claveAcceso" etiqueta="Contraseña" tipoCampo="password" Icono={LockKeyhole} valor={usuario.claveAcceso} alCambiar={actualizarCampo} autocompletado="current-password" /><div className="flex items-center justify-between text-sm"><label className="flex items-center gap-2 text-slate-600"><input type="checkbox" className="size-4 accent-emerald-700" /> Recordarme</label><span className="text-slate-400">¿Olvidaste tu contraseña?</span></div><Boton type="submit" disabled={cargando} className="w-full">{cargando ? "Ingresando…" : "Iniciar sesión"}</Boton></form><p className="mt-6 text-center text-sm text-slate-500 md:hidden">¿No tienes cuenta? <button type="button" onClick={() => cambiarVista(true)} className="font-semibold text-emerald-800">Regístrate</button></p><p className="mt-4 text-center text-sm text-slate-500">¿Eres aliado? <Link to="/login-aliado" className="font-semibold text-emerald-800 hover:underline">Ingresa aquí</Link></p></section>

    <section aria-hidden={!esRegistro} className={`p-6 transition-all duration-500 sm:p-10 lg:p-14 ${esRegistro ? "block opacity-100" : "hidden md:block md:translate-x-[8%] md:pointer-events-none md:opacity-0"}`}><Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-emerald-800"><ArrowLeft size={16} /> Volver al inicio</Link><div className="mt-6"><p className="text-sm font-bold uppercase tracking-[.18em] text-emerald-700">Faster Envíos</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Crea tu cuenta</h1><p className="mt-2 text-sm leading-6 text-slate-500">Completa tus datos para empezar a enviar.</p></div>{alerta && esRegistro && <p role="alert" className="mt-4 rounded-none border border-red-200 bg-red-50 p-3 text-sm text-red-700">{alerta}</p>}<form className="mt-5" onSubmit={registrar}><div className="grid gap-x-4 gap-y-3 sm:grid-cols-2">{camposRegistro.map(([nombre, etiqueta, tipo, Icono]) => <CampoFormulario key={nombre} identificador={`registro-${nombre}`} nombreCampo={nombre} etiqueta={etiqueta} tipoCampo={tipo} Icono={Icono} valor={usuario[nombre]} alCambiar={actualizarCampo} autocompletado={tipo === "email" ? "email" : tipo === "tel" ? "tel" : "off"} />)}</div><Boton type="submit" disabled={cargando} className="mt-5 w-full">{cargando ? "Creando cuenta…" : "Crear cuenta"}</Boton></form><p className="mt-4 text-center text-sm text-slate-500 md:hidden">¿Ya tienes cuenta? <button type="button" onClick={() => cambiarVista(false)} className="font-semibold text-emerald-800">Inicia sesión</button></p></section>

    <aside className={panelLateral}><Link to="/" className="flex items-center gap-3 font-bold"><Truck /> Faster Envíos</Link><div className="transition-all duration-300"><p className="text-sm font-semibold uppercase tracking-[.18em] text-emerald-200">{esRegistro ? "Únete a nuestra comunidad" : "Tu operación, en movimiento"}</p><h2 className="mt-4 text-4xl font-bold leading-tight">{esRegistro ? "Empieza a enviar con confianza." : "Cada envío comienza con una buena conexión."}</h2><p className="mt-5 leading-7 text-emerald-100">{esRegistro ? "Crea tu cuenta y disfruta una experiencia logística sencilla y cercana." : "Accede a tu cuenta para gestionar tus envíos con Faster Envíos."}</p></div><div><p className="mb-5 text-sm text-emerald-200">Logística cercana, servicio confiable.</p><p className="text-sm text-emerald-50">{esRegistro ? "¿Ya tienes cuenta?" : "¿Aún no tienes cuenta?"}</p><button type="button" onClick={() => cambiarVista(!esRegistro)} className="mt-2 rounded-none border border-white/60 px-5 py-2.5 text-sm font-semibold transition hover:bg-white hover:text-emerald-900">{esRegistro ? "Iniciar sesión" : "Crear una cuenta"}</button></div></aside>
  </div></main>;
}
