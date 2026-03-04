import { useState, useEffect } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useInView } from 'react-intersection-observer';
import { useTranslation } from 'react-i18next';
import { Spinner, Divider } from '@heroui/react';

import MovieFilter from '../../components/FilterNav';
import { discoversTVApi } from '../../services/movie.service';
import { SkeletonCard } from '../../components/Movies/SkeletonCard';
import { useNavigate } from 'react-router-dom';
import { useLanguageStore } from '../../stores/languageStore';
import type { ITVItem } from '../../types';
import TVCard from '../../components/tv/TVCard';

export default function MovieListPage() {
  const { t } = useTranslation();
  const [filters, setFilters] = useState({});
  const { ref, inView } = useInView();
  const navigate = useNavigate();

  const { language } = useLanguageStore();
  
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError
  } = useInfiniteQuery({
    queryKey: ['tvshows', 'tvdiscover', filters, language], 
    queryFn: ({ pageParam = 1 }) => discoversTVApi({ page: pageParam, ...filters }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) return lastPage.page + 1;
      return undefined;
    },
  });

  const handleClickCard = (movieId: number) => {
    navigate(`/movie/${movieId}`);
  }

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isError) return (
    <div className="flex justify-center items-center h-screen">
      <p className="text-danger font-bold">{t('movies.error_load')}</p>
    </div>
  );

  return (
    <div className="container mx-auto px-6 py-8 max-w-7xl bg-black">
      <div className="flex flex-col md:flex-row gap-8">

        <aside className="w-full md:w-[300px] shrink-0">
          <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-bold tracking-tight">
              {t('movies.tv_explore_title')}
            </h1>
            <Divider className="bg-zinc-800" />
            <MovieFilter onApply={(newFilters) => setFilters(newFilters)} />
          </div>
        </aside>

        <main className="flex-1 mt-12">
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
                {data?.pages.map((page) =>
                  page.results.map((tv: ITVItem) => (
                    <div key={tv.id} className="max-w-44">
                      <TVCard tv={tv} onClick={() => handleClickCard(tv.id)} />
                    </div>
                  ))
                )}
              </div>

              <div ref={ref} className="w-full py-12 flex flex-col items-center gap-4">
                {isFetchingNextPage ? (
                  <Spinner color="danger" label={t('movies.loading_more')} labelColor="danger" />
                ) : (
                  <p className="text-zinc-500 text-sm italic">
                    {hasNextPage ? t('movies.scroll_for_more') : t('movies.no_more')}
                  </p>
                )}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
