import { supabase } from '../lib/supabase';
export interface IComment {
  id: string;
  movie_id: string;
  user_id: string;
  user_email: string;
  content: string;
  created_at: string;
  profiles?: {
    avatar_url: string;
    full_name: string;
  };
}

export const commentApi = {

  getByMovieId: async (movieId: string): Promise<IComment[]> => {
    const { data, error } = await supabase
      .from('comments')
      .select('*, profiles(avatar_url, full_name)')
      .eq('movie_id', movieId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as IComment[];
  },

  create: async (payload: { movie_id: string; user_id: string; user_email: string; content: string }) => {
    const { data, error } = await supabase
      .from('comments')
      .insert([payload])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  delete: async (commentId: string) => {
    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', commentId);

    if (error) throw error;
    return true;
  },

  update: async (commentId: string, content: string) => {
    const { data, error } = await supabase
      .from('comments')
      .update({ content })
      .eq('id', commentId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};
