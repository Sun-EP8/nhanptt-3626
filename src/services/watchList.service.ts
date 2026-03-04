import { supabase } from "../lib/supabase";

export type MediaType = 'movie' | 'tv';

export interface IWatchlistItem {
  id: number;
  user_id: string;
  created_at: string;
  movie_id: number;
  media_type: MediaType;
  title: string;
  original_title?: string;
  poster_path: string;
  backdrop_path?: string;
  vote_average: number;
  vote_count?: number;
  release_date?: string;
  overview?: string;
}

export interface IAddWatchlistPayload {
  userId: string;
  movieId: number;
  mediaType?: MediaType;
  title: string;
  posterPath: string;
  backdropPath?: string;
  voteAverage: number;
  releaseDate?: string;
  overview?: string;
}

const PAGE_SIZE = 20;

export const watchlistService = {

  getAll: async (userId: string): Promise<IWatchlistItem[]> => {
    const { data, error } = await supabase
      .from('watchlist')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  checkExist: async (userId: string, movieId: number, mediaType: MediaType = 'movie'): Promise<boolean> => {
    const { data, error } = await supabase
      .from('watchlist')
      .select('id')
      .eq('user_id', userId)
      .eq('movie_id', movieId)
      .eq('media_type', mediaType)
      .maybeSingle();

    if (error && error.code !== 'PGRST116') {
      console.error("Error checking watchlist:", error);
      throw error;
    }

    return !!data;
  },

  add: async ({ userId, movieId, mediaType = 'movie', title, posterPath, voteAverage }: IAddWatchlistPayload): Promise<IWatchlistItem> => {
    const { data, error } = await supabase
      .from('watchlist')
      .insert({
        user_id: userId,
        movie_id: movieId,
        media_type: mediaType,
        title: title,
        poster_path: posterPath,
        vote_average: voteAverage
      })
      .select()
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  remove: async (userId: string, movieId: number, mediaType: MediaType = 'movie'): Promise<void> => {
    const { error } = await supabase
      .from('watchlist')
      .delete()
      .eq('user_id', userId)
      .eq('movie_id', movieId)
      .eq('media_type', mediaType);

    if (error) throw error;
  },

  getAllPaginated: async (userId: string, pageParam: number = 0) => {
    const from = pageParam * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;

    const { data, error } = await supabase
      .from('watchlist')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(from, to);

    if (error) throw error;
    return data || [];
  },
};
