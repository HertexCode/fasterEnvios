import React from "react";
import useRegistro from "../hooks/useRegistro.jsx";

const Register = ({ tipoCuenta = "cliente", rol = "CLIENT", alCambiarALogin }) => {
  const { usuario, alerta, cargando, exitoso, cambiarUsuario, registrar } = useRegistro({ rol });
  const { name, lastName, city, phoneNumber, identityDocument, email, password, passwordConfirmation, cedulaConfirmation, emailConfirmation } = usuario;

  return (
    <section className="w-full p-6 sm:p-9">
        <div className="mb-6">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Faster Envíos · {tipoCuenta}</p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Crea tu cuenta</h1>
          <p className="mt-2 text-sm text-slate-500">Completa tus datos para empezar a usar Faster Envíos.</p>
        </div>
        {alerta && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 mb-4 text-sm">
            {alerta}
          </div>
        )}
        {exitoso && (
          <div
          className="bg-green-400 border-l-4 border-green-600 text-green-950 p-3 mb-4 text-sm"
          >
            {exitoso}
          </div>
        )
        }
        <form
          className="login-form"
          id={`registro-${rol}`}
          noValidate
          onSubmit={registrar}
        >
          <div className="form-group mb-5 form-dual flex gap-4">
            <div className="input-wrapper relative w-1/2">
              <input
                type="text"
                id="name"
                value={name}
                name="name"
                placeholder="Nombre"
                required
                autoComplete="name"
                onChange={cambiarUsuario}
                className="bg-white border-2 border-slate-200 rounded-lg px-4 pb-2 pt-3 text-slate-800 text-base transition-all duration-200 w-full outline-none focus:border-emerald-800 peer placeholder:text-slate-400"
              />
            </div>
            <span className="block text-red-500 text-xs font-medium mt-1 ml-1 opacity-0 -translate-y-1 transition-all duration-200" id="nameError"></span>

            <div className="input-wrapper relative w-1/2">
              <input
                type="text"
                id="lastName"
                value={lastName}
                name="lastName"
                placeholder="Apellidos"
                required
                autoComplete="lastName"
                onChange={cambiarUsuario}
                className="bg-white border-2 border-slate-200 rounded-lg px-4 pb-2 pt-3 text-slate-800 text-base transition-all duration-200 w-full outline-none focus:border-emerald-800 peer"
              />
            </div>
            <span className="block text-red-500 text-xs font-medium mt-1 ml-1 opacity-0 -translate-y-1 transition-all duration-200" id="lastNameError"></span>
          </div>

          <div className="form-group mb-5 form-dual flex gap-4">
            <div className="input-wrapper relative w-1/2">
              <input
                type="text"
                id="city"
                value={city}
                name="city"
                placeholder="Ciudad"
                required
                autoComplete="city"
                onChange={cambiarUsuario}
                className="bg-white border-2 border-slate-200 rounded-lg px-4 pb-2 pt-3 text-slate-800 text-base transition-all duration-200 w-full outline-none focus:border-emerald-800 peer"
              />
            </div>
            <span className="block text-red-500 text-xs font-medium mt-1 ml-1 opacity-0 -translate-y-1 transition-all duration-200" id="cityError"></span>

            <div className="input-wrapper relative w-1/2">
              <input
                type="text"
                id="phoneNumber"
                value={phoneNumber}
                name="phoneNumber"
                placeholder="Celular"
                required
                autoComplete="phoneNumber"
                onChange={cambiarUsuario}
                className="bg-white border-2 border-slate-200 rounded-lg px-4 pb-2 pt-3 text-slate-800 text-base transition-all duration-200 w-full outline-none focus:border-emerald-800 peer"
              />
            </div>
            <span className="block text-red-500 text-xs font-medium mt-1 ml-1 opacity-0 -translate-y-1 transition-all duration-200" id="contactError"></span>
          </div>
          <div className="form-group mb-5 form-dual flex gap-4">
            <div className="input-wrapper relative w-1/2">
              <input
                type="text"
                id="identityDocument"
                value={identityDocument}
                name="identityDocument"
                placeholder="Cédula"
                required
                autoComplete="identityDocument"
                onChange={cambiarUsuario}
                className="bg-white border-2 border-slate-200 rounded-lg px-4 pb-2 pt-3 text-slate-800 text-base transition-all duration-200 w-full outline-none focus:border-emerald-800 peer"
              />
            </div>
            <span className="block text-red-500 text-xs font-medium mt-1 ml-1 opacity-0 -translate-y-1 transition-all duration-200" id="cedulaError"></span>

            <div className="input-wrapper relative w-1/2">
              <input
                type="text"
                id="cedulaConfirmation"
                value={cedulaConfirmation}
                name="cedulaConfirmation"
                placeholder="Confirmar Cédula"
                required
                autoComplete="cedulaConfirmation"
                onChange={cambiarUsuario}
                className="bg-white border-2 border-slate-200 rounded-lg px-4 pb-2 pt-3 text-slate-800 text-base transition-all duration-200 w-full outline-none focus:border-emerald-800 peer"
              />
            </div>
            <span className="block text-red-500 text-xs font-medium mt-1 ml-1 opacity-0 -translate-y-1 transition-all duration-200" id="cedulaConfirmationError"></span>
          </div>

          <div className="form-group mb-5">
            <div className="input-wrapper relative">
              <input
                type="email"
                id="email"
                value={email}
                name="email"
                placeholder="Correo"
                required
                autoComplete="email"
                onChange={cambiarUsuario}
                className="bg-white border-2 border-slate-200 rounded-lg px-4 pb-2 pt-3 text-slate-800 text-base transition-all duration-200 w-full outline-none focus:border-emerald-800 peer"
              />
            </div>
            <span className="block text-red-500 text-xs font-medium mt-1 ml-1 opacity-0 -translate-y-1 transition-all duration-200" id="emailError"></span>
          </div>
          <div className="form-group mb-5">
            <div className="input-wrapper relative">
              <input
                type="email"
                id="emailConfirmation"
                value={emailConfirmation}
                name="emailConfirmation"
                placeholder="Confirmar Correo"
                required
                autoComplete="emailConfirmation"
                onChange={cambiarUsuario}
                className="bg-white border-2 border-slate-200 rounded-lg px-4 pb-2 pt-3 text-slate-800 text-base transition-all duration-200 w-full outline-none focus:border-emerald-800 peer"
              />
            </div>
            <span className="block text-red-500 text-xs font-medium mt-1 ml-1 opacity-0 -translate-y-1 transition-all duration-200" id="emailConfirmationError"></span>
          </div>

          <div className="form-group mb-5">
            <div className="input-wrapper relative password-wrapper">
              <input
                type="password"
                id="password"
                value={password}
                name="password"
                placeholder="Contraseña"
                required
                autoComplete="current-password"
                onChange={cambiarUsuario}
                className="bg-white border-2 border-slate-200 rounded-lg px-4 pb-2 pt-3 pr-12 text-slate-800 text-base transition-all duration-200 w-full outline-none focus:border-emerald-800 peer"
              />
              <button
                type="button"
                className="password-toggle"
                id="passwordToggle"
                aria-label="Toggle password visibility"
              >
                <span className="eye-icon"></span>
              </button>
            </div>
            <span className="block text-red-500 text-xs font-medium mt-1 ml-1 opacity-0 -translate-y-1 transition-all duration-200" id="passwordError"></span>
          </div>
          <div className="form-group mb-5">
            <div className="input-wrapper relative password-wrapper">
              <input
                type="password"
                id="passwordConfirmation"
                value={passwordConfirmation}
                name="passwordConfirmation"
                placeholder="Confirmar Contraseña"
                required
                autoComplete="current-password"
                onChange={cambiarUsuario}
                className="bg-white border-2 border-slate-200 rounded-lg px-4 pb-2 pt-3 pr-12 text-slate-800 text-base transition-all duration-200 w-full outline-none focus:border-emerald-800 peer"
              />
              <button
                type="button"
                className="password-toggle"
                id="passwordToggle"
                aria-label="Toggle password visibility"
              >
                <span className="eye-icon"></span>
              </button>
            </div>
            <span className="block text-red-500 text-xs font-medium mt-1 ml-1 opacity-0 -translate-y-1 transition-all duration-200" id="passwordConfirmationError"></span>
          </div>

          <button
            type="submit"
            //cargando inicia como false
            disabled={cargando}
            className={`w-full bg-emerald-800 border-none rounded-lg px-6 py-3 text-white text-base font-semibold cursor-pointer transition-all duration-200 relative mb-6 hover:bg-emerald-900 active:translate-y-0.5 
              ${cargando ? 'opacity-50 cursor-not-allowed':'cursor-pointer hover:bg-emerald-900 active:translate-y-0.5' }`}
              >
          
          <span 
          //cuando cargando es true desaparece el texto y se vuelve opaco el btn */
          className={`transition-opacity duration-200 ${cargando ? 'opacity-0' : 'opacity-100'}`}>Registrarme</span>
          
          <span 
          /*este span es la ruedita que se activa cuando cargando es true */
          className={`btn-loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 border-2 border-transparent border-t-white rounded-full animate-spin transition-opacity duration-200 
                        ${cargando ? 'opacity-100' : 'opacity-0'}`}>
                        </span>
        </button>
      </form>

      <p className="mt-5 text-sm text-slate-600">¿Ya tienes una cuenta? <button type="button" onClick={alCambiarALogin} className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950">Iniciar sesión</button></p>
    </section>
  );
};
export default Register;
