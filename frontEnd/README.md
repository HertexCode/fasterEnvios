# Faster Envíos — frontend

Aplicación de cliente y portal de aliados construidos con React, Vite y Tailwind CSS. La interfaz está en español y comparte una línea visual basada en verde esmeralda, tonos neutros y componentes adaptables a móvil.

## Puesta en marcha

```bash
npm install
npm run dev
```

Configura `VITE_API_URL` en el entorno local para apuntar al servidor de la API. Comandos disponibles: `npm run build`, `npm run lint` y `npm run preview`.

## Rutas principales

- `/` y `/home`: página pública con inicio, Nosotros, Servicios, Contáctanos, Únete y consulta de guía.
- `/login` y `/register`: dos estados de una misma pantalla de autenticación. El panel lateral se desliza al alternar entre acceso y registro.
- `/login-aliado`: acceso de aliados.
- `/dashboard-aliado`: panel de aliado protegido por autenticación.

## Organización por funcionalidades

- `src/features/autenticacion`: inicio de sesión, registro, protección de rutas, contexto y hook de autenticación.
- `src/features/envios`: creación de envíos, pagos y factura.
- `src/features/panelAliado`: página principal y componentes del panel de aliados.
- `src/features/paginaPublica`: inicio y contenido público.
- `src/api`: cliente HTTP y funciones para iniciar sesión, registrar usuarios, consultar perfil, crear envíos y registrar pagos. Los componentes no llaman directamente a Axios ni construyen rutas del backend.
- `src/components`: controles compartidos (`Boton`, `Tarjeta` y `CampoFormulario`) reutilizados por distintas funcionalidades.
- `src/index.css`: importación de Tailwind y estilos base compartidos. Los estilos de componentes se expresan con utilidades Tailwind.

Los iconos de interfaz se renderizan con `lucide-react`. Las imágenes existentes del logotipo y del banner permanecen como recursos visuales de marca.

## Estado y siguientes mejoras

- La consulta de guía presenta una confirmación de interfaz; falta conectarla a un endpoint de rastreo real.
- Los datos de contacto y horarios deben confirmarse con el negocio antes de publicarlos.
- El enlace de recuperación de contraseña todavía no tiene flujo asociado.
- Conviene revisar la experiencia móvil de cada módulo del dashboard y unificar los formularios de acceso de cliente y aliado.
- El registro envía al endpoint existente `/auth/register`; se recomienda confirmar con backend el contrato de respuesta y el destino posterior al alta.
