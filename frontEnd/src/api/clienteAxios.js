import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL 

const clienteAxios = axios.create({
    baseURL: API_URL
});

export default clienteAxios;