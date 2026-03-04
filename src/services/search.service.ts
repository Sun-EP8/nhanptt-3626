import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

interface ISearchParams {
  query?: string;
  page?: number;
  language?: string;
}

export const searchApi = {
  searchMovies: async ({ query, page, language = 'vi-VN' }: ISearchParams) => {
    const res = await axios.get(`${BASE_URL}/search/movie`, {
      params: { api_key: API_KEY, query, page, language }
    });
    return res.data;
  },
  searchTvShows: async ({ query, page, language = 'vi-VN' }: ISearchParams) => {
    const res = await axios.get(`${BASE_URL}/search/tv`, {
      params: { api_key: API_KEY, query, page, language }
    });
    return res.data;
  },
  searchPeople: async ({ query, page, language = 'vi-VN' }: ISearchParams) => {
    const res = await axios.get(`${BASE_URL}/search/person`, {
      params: { api_key: API_KEY, query, page, language }
    });
    return res.data;
  }
};
