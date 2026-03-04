import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { commentApi } from "../services/comment.service";
import { useAuthStore } from "../stores/authStore";
import { addToast } from "@heroui/react";

export const useComments = (movieId: string) => {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  const queryKey = ['comments', movieId];

  const { data: comments, isLoading, error } = useQuery({
    queryKey: queryKey,
    queryFn: () => commentApi.getByMovieId(movieId),
    enabled: !!movieId,
  });

  const addMutation = useMutation({
    mutationFn: async (content: string) => {
      if (!user) throw new Error("Vui lòng đăng nhập để bình luận");
      return commentApi.create({
        movie_id: movieId,
        user_id: user.id,
        user_email: user.email || '',
        content: content,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      addToast({ title: "Đã đăng bình luận", color: "success" });
    },
    onError: (err) => {
      addToast({ title: "Lỗi", description: err.message, color: "danger" });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: commentApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      addToast({ title: "Đã xóa bình luận", color: "default" });
    },
    onError: (err) => {
      addToast({ title: "Lỗi xóa", description: err.message, color: "danger" });
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, content }: { id: string, content: string }) => 
      commentApi.update(id, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      addToast({ title: "Đã cập nhật bình luận", color: "success" });
    },
    onError: (err) => {
      addToast({ title: "Lỗi cập nhật", description: err.message, color: "danger" });
    }
  });

  return {
    comments: comments || [],
    isLoading,
    error,

    addComment: addMutation.mutate,
    deleteComment: deleteMutation.mutate,
    updateComment: updateMutation.mutate,

    
    isAdding: addMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isUpdating: updateMutation.isPending,
  };
};
