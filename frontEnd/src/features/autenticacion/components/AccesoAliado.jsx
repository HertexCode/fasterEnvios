import { ArrowLeft, LockKeyhole, Mail, Truck } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { configurarToken, iniciarSesion } from "../../../api/autenticacionApi.js";
import Boton from "../../../components/Boton.jsx";
import CampoFormulario from "../../../components/CampoFormulario.jsx";
import usarAutenticacion from "../hooks/usarAutenticacion.jsx";

export default function AccesoAliado() {
  const navegar = useNavigate();
  const { guardarAutenticacion } = usarAutenticacion();
  const [usuario, guardarUsuario] = useState({ email: "", password: "" });
  const [alerta, guardarAlerta] = useState("");
  const [cargando, guardarCargando] = useState(false);
  const actualizarCampo = (evento) => guardarUsuario((actual) => ({ ...actual, [evento.target.name]: evento.target.value }));
  const enviarFormulario = async (evento) => {
    evento.preventDefault();
    if (!usuario.email.trim() || !usuario.password.trim()) return guardarAlerta("Completa tu correo y contraseña para continuar.");
    if (usuario.password.length < 6) return guardarAlerta("La contraseña debe tener al menos 6 caracteres.");
    guardarAlerta(""); guardarCargando(true);
    try {
      localStorage.removeItem("token"); configurarToken(null);
      const datosRespuesta = await iniciarSesion(usuario);
      localStorage.setItem("token", datosRespuesta.token); configurarToken(datosRespuesta.token); guardarAutenticacion(datosRespuesta.user || {}); navegar("/dashboard-aliado");
    } catch (error) { guardarAlerta(error.response?.data?.msg || error.response?.data?.message || "No fue posible iniciar sesión. Inténtalo de nuevo."); }
    finally { guardarCargando(false); }
  };
  return <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10"><div className="grid w-full max-w-5xl overflow-hidden rounded-none bg-white shadow-none md:grid-cols-2"><section className="hidden flex-col justify-between bg-emerald-800 p-10 text-white md:flex"><Link to="/" className="flex items-center gap-3 font-bold"><Truck /> Faster Envíos</Link><div><p className="text-sm font-semibold uppercase tracking-[.18em] text-emerald-200">Portal de aliados</p><h1 className="mt-4 text-4xl font-bold leading-tight">Crezcamos juntos, envío a envío.</h1><p className="mt-5 leading-7 text-emerald-100">Gestiona tu operación y mantente conectado a nuestra red logística.</p></div><p className="text-sm text-emerald-200">Logística cercana, servicio confiable.</p></section><section className="p-7 sm:p-10 lg:p-14"><Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-emerald-800"><ArrowLeft size={16} /> Volver al inicio</Link><div className="mt-10"><p className="text-sm font-bold uppercase tracking-[.18em] text-emerald-700">Bienvenido</p><h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Acceso de aliados</h2><p className="mt-3 text-sm leading-6 text-slate-500">Ingresa tus credenciales para acceder al panel de gestión.</p></div>{alerta && <p role="alert" className="mt-6 rounded-none border border-red-200 bg-red-50 p-3 text-sm text-red-700">{alerta}</p>}<form className="mt-7 space-y-5" onSubmit={enviarFormulario}><CampoFormulario identificador="correo-aliado" nombreCampo="email" etiqueta="Correo electrónico" tipoCampo="email" Icono={Mail} autocompletado="email" valor={usuario.email} alCambiar={actualizarCampo} /><CampoFormulario identificador="clave-aliado" nombreCampo="password" etiqueta="Contraseña" tipoCampo="password" Icono={LockKeyhole} autocompletado="current-password" valor={usuario.password} alCambiar={actualizarCampo} /><Boton type="submit" disabled={cargando} className="w-full">{cargando ? "Ingresando…" : "Ingresar al panel"}</Boton></form><p className="mt-7 text-center text-sm text-slate-500">¿Buscas tu cuenta de cliente? <Link to="/login" className="font-semibold text-emerald-800 hover:underline">Inicia sesión aquí</Link></p></section></div></main>;
}
