import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 phút: Data được coi là mới, không fetch lại
      gcTime: 1000 * 60 * 30,   // 30 phút: Xóa cache khỏi bộ nhớ nếu không dùng
      refetchOnWindowFocus: false, // Tắt vụ user chuyển tab quay lại tự fetch (đỡ tốn API)
      retry: 1, // Thử lại 1 lần nếu fail
    },
  },
});
