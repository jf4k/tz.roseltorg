import axios, { type AxiosInstance } from 'axios';

const baseURL = import.meta.env.VITE_FRONTEND_BASEURL;

const instance: AxiosInstance = axios.create({
  baseURL,
});

export default instance;
