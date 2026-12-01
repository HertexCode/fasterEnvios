import ImagenRespaldo from "../../../assets/banner.jpg";

const useRespaldoImagenRepartidor = () => {
  const manejarFalloImagen = (evento) => {
    const imagen = evento.currentTarget;
    imagen.onerror = null;
    imagen.src = ImagenRespaldo;
    imagen.alt = "Carretera que representa una ruta de entrega de Faster Env\u00edos";

    const contenedor = imagen.closest("[data-contenedor-imagen]");
    const credito = contenedor?.querySelector("[data-credito-foto]");
    const fuente = contenedor?.querySelector("[data-fuente-foto]");

    if (credito) credito.textContent = "Imagen local de Faster Env\u00edos";
    if (fuente) fuente.remove();
  };

  return { manejarFalloImagen };
};

export default useRespaldoImagenRepartidor;
