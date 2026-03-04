import { useQuery, useMutation, useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { watchlistService, type MediaType, type IWatchlistItem } from "../services/watchList.service";
import { useAuthStore } from "../stores/authStore";
import { addToast } from "@heroui/react";
import { useLanguageStore } from "../stores/languageStore";

interface UseWatchlistProps {
  movieId?: number;
  mediaType?: MediaType;
  title?: string;
  posterPath?: string;
  voteAverage?: number;
}

export const useWatchlist = (props?: UseWatchlistProps) => {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const { language } = useLanguageStore();
  
  const { 
    movieId, 
    mediaType = 'movie', 
    title = "", 
    posterPath = "", 
    voteAverage = 0 
  } = props || {};

  const listKey = ["watchlist-infinite", user?.id, language];
  const itemKey = ["watchlist-item", user?.id, movieId, mediaType, language];

  const infiniteQuery = useInfiniteQuery({
    queryKey: listKey,
    queryFn: async ({ pageParam = 0 }): Promise<IWatchlistItem[]> => {
      if (!user) return [];
      
      try {
        const data = await watchlistService.getAllPaginated(user.id, pageParam as number);
        return Array.isArray(data) ? data : [];
      } catch (error) {
        console.error("Lỗi fetch watchlist:", error);
        return [];
      }
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage || !Array.isArray(lastPage)) {
        return undefined;
      }

      return lastPage.length < 12 ? undefined : allPages.length;
    },
    enabled: !!user && !movieId,
  });

  const watchlist = infiniteQuery.data?.pages?.flatMap((page) => page || []) || [];

  const checkQuery = useQuery({
    queryKey: itemKey,
    queryFn: async () => {
      if (!user || !movieId) return false;
      return watchlistService.checkExist(user.id, movieId, mediaType);
    },
    enabled: !!user && !!movieId, 
  });

  const addMutation = useMutation({
    mutationFn: () => {
      if (!user) throw new Error("Vui lòng đăng nhập");
      if (!movieId) throw new Error("Thiếu ID phim");
      return watchlistService.add({ 
        userId: user.id, movieId, mediaType, title, posterPath, voteAverage 
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: listKey });
      queryClient.setQueryData(itemKey, true);
      addToast({ title: "Đã thêm vào danh sách", color: "success" });
    },
    onError: (err) => addToast({ title: "Lỗi", description: err.message, color: "danger" })
  });

  const removeMutation = useMutation({
    mutationFn: async (variables?: { id: number; type: MediaType }) => {
      if (!user) throw new Error("Vui lòng đăng nhập");
      const targetId = variables?.id || movieId;
      const targetType = variables?.type || mediaType;

      if (!targetId) throw new Error("Không tìm thấy ID phim");
      return watchlistService.remove(user.id, targetId, targetType);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: listKey });
      if (movieId && (!variables?.id || variables.id === movieId)) {
        queryClient.setQueryData(itemKey, false);
      }
      addToast({ title: "Đã xóa khỏi danh sách", color: "default" });
    },
    onError: (err) => addToast({ title: "Lỗi", description: err.message, color: "danger" })
  });

  return {
    watchlist,
    isLoading: infiniteQuery.isLoading,
    isFetchingNextPage: infiniteQuery.isFetchingNextPage,
    hasNextPage: infiniteQuery.hasNextPage,
    fetchNextPage: infiniteQuery.fetchNextPage,
    isInList: checkQuery.data,
    add: addMutation.mutate,
    remove: removeMutation.mutate,
    isBusy: addMutation.isPending || removeMutation.isPending
  };
};
