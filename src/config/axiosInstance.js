import axios from "axios";


const baseURL = `${import.meta.env.VITE_API_URL}/api` || "/api";

export const AxiosInstance = axios.create({
    baseURL,
    withCredentials: true,
});

