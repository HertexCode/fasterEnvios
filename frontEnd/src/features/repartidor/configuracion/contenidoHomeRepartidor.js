import { IconoBilletera, IconoCamion, IconoReloj, IconoUbicacion } from "../../../components/iconos/index.jsx";

export const rutaIngresoRepartidor = "/repartidor/login";

export const beneficiosRepartidor = [
  {
    icono: IconoReloj,
    titulo: "Flexibilidad en tu jornada",
    texto: "Organiza tus recorridos y conoce c\u00f3mo funciona la operaci\u00f3n antes de comenzar.",
  },
  {
    icono: IconoUbicacion,
    titulo: "Rutas con prop\u00f3sito",
    texto: "Ayuda a conectar personas y negocios llevando sus paquetes a destino.",
  },
  {
    icono: IconoBilletera,
    titulo: "Informaci\u00f3n clara",
    texto: "Revisa las condiciones y los detalles de la colaboraci\u00f3n durante tu proceso de ingreso.",
  },
  {
    icono: IconoCamion,
    titulo: "Acompa\u00f1amiento",
    texto: "Conoce las herramientas y pautas de entrega que usar\u00e1s en cada recorrido.",
  },
];

export const pasosIngresoRepartidor = [
  { numero: "01", titulo: "Crea tu acceso", texto: "Entra al portal de repartidores y selecciona el registro." },
  { numero: "02", titulo: "Comparte tus datos", texto: "Completa la informaci\u00f3n solicitada para iniciar el proceso." },
  { numero: "03", titulo: "Conoce la operaci\u00f3n", texto: "Revisa los siguientes pasos y las condiciones para comenzar." },
];

export const preguntasRepartidor = [
  {
    pregunta: "\u00bfC\u00f3mo me registro?",
    respuesta: "Pulsa Unirme, entra al portal de repartidores y cambia al formulario de registro para compartir tus datos.",
  },
  {
    pregunta: "\u00bfD\u00f3nde consulto los requisitos?",
    respuesta: "Los requisitos y condiciones se presentan durante el tr\u00e1mite en el portal de repartidores.",
  },
  {
    pregunta: "\u00bfPuedo iniciar el registro desde el celular?",
    respuesta: "S\u00ed. La p\u00e1gina y el formulario se adaptan a pantallas m\u00f3viles.",
  },
];

export const anioActual = new Date().getFullYear();

export const fotosRepartidor = [
  {
    url: "https://images.unsplash.com/photo-1779518084038-c9ced1f8790f?auto=format&fit=crop&w=1400&q=82",
    textoAlternativo: "Repartidor en motocicleta con casco y caja de entregas",
    credito: "Vong Vathanak · Unsplash",
    fuente: "https://unsplash.com/photos/man-in-orange-helmet-riding-a-delivery-scooter-WEeQhcNdZ-g",
  },
  {
    url: "https://images.unsplash.com/photo-1774560745853-bcd965d85d12?auto=format&fit=crop&w=1000&q=80",
    textoAlternativo: "Persona repartidora en bicicleta con mochila amarilla",
    credito: "Charles Puaud · Unsplash",
    fuente: "https://unsplash.com/photos/delivery-person-with-a-yellow-backpack-on-a-bicycle-3EGuF0LvPPM",
  },
  {
    url: "https://images.unsplash.com/photo-1620455800201-7f00aeef12ed?auto=format&fit=crop&w=1000&q=80",
    textoAlternativo: "Repartidor organizando paquetes junto a una camioneta amarilla",
    credito: "Claudio Schwarz · Unsplash",
    fuente: "https://unsplash.com/photos/delivery-person-loading-cardboard-boxes-a85IYeAXgxU",
  },
  {
    url: "https://images.unsplash.com/photo-1758523670564-d1d6a734dc0b?auto=format&fit=crop&w=1000&q=80",
    textoAlternativo: "Entrega de un paquete en la puerta de una vivienda",
    credito: "Vitaly Gariev · Unsplash",
    fuente: "https://unsplash.com/photos/couple-signing-for-a-package-delivery-at-the-door-Kd27X69pYyo",
  },
];

export const fotosGaleriaRepartidor = fotosRepartidor.slice(1);
