import axios from 'axios';
import { useLanguageStore } from "../stores/languageStore";

const tmdbClient = axios.create({
  baseURL: import.meta.env.VITE_BASE_API || 'https://api.themoviedb.org/3',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: parseInt(import.meta.env.VITE_API_TIMEOUT || '10000'),
});

tmdbClient.interceptors.request.use(
  (config) => {
    const lang = useLanguageStore.getState().language;
    config.params = {
      ...config.params,
      api_key: import.meta.env.VITE_TMDB_API_KEY,
      language: lang || 'en-US',
    };
    return config;
  },
  (error) => Promise.reject(error)
);

tmdbClient.interceptors.response.use(
  (response) => {
    return response; 
  },
  (error) => {
    console.error('API Error:', error?.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default tmdbClient;
