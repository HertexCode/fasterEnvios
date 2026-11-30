import React from "react";
import { IconoUbicacion, IconoTelefono, IconoCorreo } from "../iconos";
import { Link } from "react-router-dom";
import LogoAguila from "../../assets/Logo-aguila.png";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img src={LogoAguila} alt="Faster Envíos" className="h-12 w-auto bg-white/10 p-1.5 rounded-lg" />
              <div>
                <span className="text-xl font-black text-white tracking-wider block">
                  FASTER<span className="text-emerald-500">ENVÍOS</span>
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  Operador Logístico Autorizado
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Conectamos a todo el país con envíos exprés, logística empresarial segura y la más avanzada tecnología de trazabilidad en tiempo real.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950 text-emerald-400 text-xs font-semibold rounded-full border border-emerald-800">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Red Nacional Activa
              </span>
              <span className="text-xs text-slate-400">+500k Envíos Realizados</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Navegación</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-emerald-400 transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/servicios" className="hover:text-emerald-400 transition-colors">
                  Servicios de Envío
                </Link>
              </li>
              <li>
                <Link to="/cotizador" className="hover:text-emerald-400 transition-colors">
                  Cotizador de Tarifas
                </Link>
              </li>
              <li>
                <Link to="/rastrear" className="hover:text-emerald-400 transition-colors">
                  Rastrear Guía
                </Link>
              </li>
              <li>
                <Link to="/nosotros" className="hover:text-emerald-400 transition-colors">
                  Acerca de Nosotros
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="hover:text-emerald-400 transition-colors">
                  Sedes y Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Logistics Services */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Servicios</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="hover:text-white transition cursor-pointer">Envíos Exprés 24h</li>
              <li className="hover:text-white transition cursor-pointer">Paquetería Nacional</li>
              <li className="hover:text-white transition cursor-pointer">Carga Pesada & Mercancías</li>
              <li className="hover:text-white transition cursor-pointer">Mensajería Urbana e-Commerce</li>
              <li className="hover:text-white transition cursor-pointer">Almacenamiento & Bodega</li>
              <li className="hover:text-white transition cursor-pointer">Envíos Internacionales</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Contacto</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <IconoUbicacion className="w-5 h-5" aria-hidden="true" />
                <span>Av. Principal de Logística #45-12, Bogotá, Colombia</span>
              </li>
              <li className="flex items-center gap-2.5">
                <IconoTelefono className="w-5 h-5" aria-hidden="true" />
                <span>PBX: (+57) 601 555-0199</span>
              </li>
              <li className="flex items-center gap-2.5">
                <IconoCorreo className="w-5 h-5" aria-hidden="true" />
                <span>contacto@fasterenvios.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Faster Envíos S.A.S. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer transition">Términos y Condiciones</span>
            <span className="hover:text-slate-400 cursor-pointer transition">Política de Tratamiento de Datos</span>
            <span className="hover:text-slate-400 cursor-pointer transition">Supertransporte</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
