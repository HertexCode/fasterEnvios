import axios from "axios";

const direccionApi = import.meta.env.VITE_API_URL || "https://faster-envios-backend.up.railway.app/api/v1";

const clienteApi = axios.create({ baseURL: direccionApi });

export default clienteApi;
