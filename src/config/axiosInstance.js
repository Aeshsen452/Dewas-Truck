import axios from "axios";

const baseURL = import.meta.env.PRIVATE_API_SECRET


export const AxiosInstance = axios.create({
    baseURL,
    withCredentials: true
})

