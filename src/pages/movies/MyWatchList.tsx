import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../../stores/authStore";
import { useWatchlist } from "../../hooks/useWatchList";
import { useInView } from "react-intersection-observer";
import {
  Card,
  CardFooter,
  Image,
  Button,
  Spinner,
  Chip
} from "@heroui/react";
import { Trash2, Film, Tv, Star, PlayCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function MyWatchListPage() {
  const { user } = useAuthStore();

  const { 
    watchlist, 
    isLoading, 
    remove, 
    isBusy,
    fetchNextPage, 
    hasNextPage, 
    isFetchingNextPage 
  } = useWatchlist();

  const { ref, inView } = useInView();
  const { t } = useTranslation();

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-4">
        <Spinner size="lg" color="danger" />
        <p className="text-zinc-500 animate-pulse">{ t('home.trending.loading') }</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white gap-6">
        <h2 className="text-2xl font-bold">{t('auth.login.require')}</h2>
        <Button as={Link} to="/auth/login" color="danger" variant="shadow">
          { t('navbar.login') }
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8 pt-24">

      <div className="flex items-center justify-between mb-8 border-l-4 border-danger pl-4">
        <div>
          <h1 className="text-3xl font-bold">{ t('movies.watchlist.subtitle') }</h1>
        </div>
        <Chip variant="flat" color="default" className="text-zinc-300 bg-zinc-800">
          ({watchlist.length})
        </Chip>
      </div>

      {watchlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-zinc-500 gap-4 border border-dashed border-zinc-800 rounded-xl">
          <Film size={48} strokeWidth={1} />
          <p className="text-lg">{t('no_data')}</p>
          <Button as={Link} to="/" color="primary" variant="flat">
            { t('movies.watchlist.explore_now')}
          </Button>
        </div>

      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {watchlist.map((item) => (
              <div key={`${item.movie_id}-${item.media_type}`} className="relative group">
                <Link to={`/movie/${item.movie_id}`}>
                  <Card 
                    isPressable 
                    className="w-full h-full bg-zinc-900 border-none group-hover:scale-105 transition-transform duration-500"
                  >
                    <Image
                      src={item.poster_path ? `${import.meta.env.VITE_IMAGE_BASE_URL}${item.poster_path}` : "https://via.placeholder.com/500x750"}
                      alt={item.title}
                      className="w-full object-cover aspect-[2/3]"
                      classNames={{ wrapper: "w-full h-full !max-w-none" }} 
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                      <PlayCircle size={48} className="text-white drop-shadow-lg" fill="rgba(0,0,0,0.5)" />
                    </div>

                    <CardFooter className="absolute bottom-0 z-10 bg-gradient-to-t from-black via-black/80 to-transparent pt-12 pb-3 flex-col items-start gap-1">
                      <p className="text-tiny text-white/90 font-bold truncate w-full uppercase tracking-wider">
                        {item.title}
                      </p>
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-1">
                          <Star size={12} className="text-yellow-500 fill-yellow-500" />
                          <span className="text-[10px] text-zinc-300 font-bold">
                            {item.vote_average?.toFixed(1) || "N/A"}
                          </span>
                        </div>
                        {item.media_type === 'tv' ? <Tv size={12} className="text-zinc-400"/> : <Film size={12} className="text-zinc-400"/>}
                      </div>
                    </CardFooter>
                  </Card>
                </Link>

                <Button
                  isIconOnly size="sm" color="danger" variant="solid" radius="full"
                  className="absolute top-2 right-2 z-20 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg"
                  isDisabled={isBusy}
                  onPress={() => remove({ id: item.id, type: 'movie' })}
                >
                  <Trash2 size={14} />
                </Button>
              </div>
            ))}
          </div>

          <div ref={ref} className="w-full flex justify-center py-8 mt-4 h-20">
            {isFetchingNextPage ? (
              <Spinner color="danger" label={t('home.trending.loading')} />
            ) : hasNextPage ? (
              <span className="text-zinc-600 text-sm animate-pulse">{ t('movies.watchlist.scroll_more')}</span>
            ) : (
              <span className="text-zinc-700 text-sm italic">{ t('movies.watchlist.end_of_list')}</span>
            )}
          </div>
        </>
      )}
    </div>
  );
}
