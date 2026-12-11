import axios from "axios";


const baseURL = "/api";

export const AxiosInstance = axios.create({
    baseURL,
    withCredentials: true,
});

