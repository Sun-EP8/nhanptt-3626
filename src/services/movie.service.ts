import tmdbClient from '../lib/http'
import axios from 'axios'
axios.defaults.baseURL = import.meta.env.VITE_API_URL

export const popularMoviesApi = async ({ page = 1, ...params }) => {
  const response = await tmdbClient.get('/movie/popular', {
    params: {
      page,
      ...params, 
    },
  });
  
  return response.data;
};

export const topRatedMoviesApi = async ({ page = 1, ...params }) => {
  return await tmdbClient.get(`/movie/top_rated`, {
    params: {
      page,
      ...params,
    },
  }).then(res => res.data)
}

export const trendingMoviesApi = async ({ page = 1, ...params }) => {
  return await tmdbClient.get(`/trending/movie/week`, {
    params: {
      page,
      ...params,
    },
  }).then(res => res.data)
}

export const upcomingMoviesApi = async ({ page = 1, ...params }) => {
  return await tmdbClient.get(`/movie/upcoming`, {
    params: {
      page,
      ...params,
    },
  }).then(res => res.data)
}

export const watchListMoviesApi = async (accountId: string, sessionId: string, page: number = 1) => {
  return await tmdbClient.get(`/account/${accountId}/watchlist/movies?session_id=${sessionId}&page=${page}`).then(res => res.data)
}

export const addToWatchListApi = async (accountId: string, sessionId: string, movieId: string, watchlist: boolean) => {
  return await tmdbClient.post(`/account/${accountId}/watchlist?session_id=${sessionId}`, {
    media_type: 'movie',
    media_id: movieId,
    watchlist,
  }).then(res => res.data)
}

export const ratedMoviesApi = async (accountId: string, sessionId: string, page: number = 1) => {
  return await tmdbClient.get(`/account/${accountId}/rated/movies?session_id=${sessionId}&page=${page}`).then(res => res.data)
}

export const movieDetailApi = async (movieId: string, params = {}) => {
  return await tmdbClient.get(`/movie/${movieId}`, {
    params: {
      append_to_response: 'videos',
      ...params,
    },
  }).then(res => res.data)
}

export const relatedMoviesApi = async (movieId: string, page: number = 1) => {
  return await tmdbClient.get(`/movie/${movieId}/similar`, {
    params: {
      page,
    },
  }).then(res => res.data)
}

export const reviewsMovieApi = async (movieId: string, page: number = 1) => {
  return await tmdbClient.get(`/movie/${movieId}/reviews`, {
    params: {
      page,
    },
  }).then(res => res.data)
}

export const movieGenresApi = async () => {
  return await tmdbClient.get('/genre/movie/list').then(res => res.data)
}

export const searchMoviesApi = async (query: string, page: number = 1, params = {}) => {
  return await tmdbClient.get('/search/movie', {
    params: {
      query,
      page,
      ...params,
    },
  }).then(res => res.data)
}

export const creditsMovieApi = async (movieId: string) => {
  return await tmdbClient.get(`/movie/${movieId}/credits`).then(res => res.data)
}

export const discoversMoviesApi = async ({ page = 1, ...params }) => {
  return await tmdbClient.get('/discover/movie', {
    params: {
      page,
      ...params,
    },
  }).then(res => res.data)
}

export const discoversTVApi = async ({ page = 1, ...params }) => {
  return await tmdbClient.get('/discover/tv', {
    params: {
      page,
      ...params,
    },
  }).then(res => res.data)
}
