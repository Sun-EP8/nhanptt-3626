import { useState, useEffect, type Key } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useInView } from 'react-intersection-observer';
import { useTranslation } from 'react-i18next';
import { useLanguageStore } from '../stores/languageStore';
import { searchApi } from '../services/search.service';
import { Tabs, Tab, Spinner } from '@heroui/react';
import { Film, Tv, Users, SearchX } from 'lucide-react';
import TVCard from '../components/tv/TVCard';
import MovieCard from '../components/Movies/MovieCard';
import { PersonCard } from '../components/People/PersonCard';
import type { IMovieCard, IPerson, ITVItem } from '../types';

export default function SearchPage() {
  const { t } = useTranslation();
  const { language } = useLanguageStore();
  
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [activeTab, setActiveTab] = useState<string>('movie');

  const { ref, inView } = useInView();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading
  } = useInfiniteQuery({
    queryKey: ['search', activeTab, query, language],
    queryFn: ({ pageParam = 1 }) => {
      if (!query) return null;

      const params = { query, page: pageParam, language };
      if (activeTab === 'movie') return searchApi.searchMovies(params);
      if (activeTab === 'tv') return searchApi.searchTvShows(params);
      if (activeTab === 'person') return searchApi.searchPeople(params);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (!lastPage) return undefined;
      if (lastPage.page < lastPage.total_pages) return lastPage.page + 1;
      return undefined;
    },
    enabled: !!query,
  });

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const searchResults = data?.pages.flatMap((page) => page?.results || []) || [];
  
  const goToMovieDetail = (movie: IMovieCard) => {
    navigate(`/movie/${movie.id}`);
  }

  const renderCard = (item: IMovieCard | ITVItem | IPerson) => {
    switch (activeTab) {
      case 'movie':
        return <MovieCard key={item.id} movie={item as IMovieCard} onClick={goToMovieDetail} />; 
        
      case 'tv':
        return <TVCard key={item.id} tv={item as ITVItem} />; 
        
      case 'person':
        return <PersonCard key={item.id} person={item as IPerson} />;
        
      default:
        return null;
    }
  };

  if (!query) {
    return (
      <div className="min-h-screen bg-black pt-24 px-8 flex flex-col items-center text-white">
        <SearchX size={64} className="text-zinc-600 mb-4" />
        <h1 className="text-2xl font-bold">Vui lòng nhập từ khóa để tìm kiếm</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-8 max-w-7xl bg-black">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        {t('movies.results_for', {query: query})}
      </h1>

      <div className="mb-8 w-full flex justify-center sm:justify-start">
        <Tabs 
          aria-label="Search Categories" 
          color="danger" 
          variant="underlined"
          selectedKey={activeTab}
          onSelectionChange={(key: Key) => setActiveTab(key as string)}
          classNames={{
            tabList: "gap-6 w-full relative rounded-none p-0 border-b border-divider",
            cursor: "w-full bg-red-500",
            tab: "max-w-fit px-0 h-12 text-lg",
          }}
        >
          <Tab
            key="movie"
            title={
              <div className="flex items-center space-x-2">
                <Film size={18} />
                <span>{t('navbar.movies')}</span>
              </div>
            }
          />
          <Tab
            key="tv"
            title={
              <div className="flex items-center space-x-2">
                <Tv size={18} />
                <span>{t('navbar.tvshows')}</span>
              </div>
            }
          />
          <Tab
            key="person"
            title={
              <div className="flex items-center space-x-2">
                <Users size={18} />
                <span>{t('navbar.people')}</span>
              </div>
            }
          />
        </Tabs>
      </div>

      {isLoading && (
        <div className="flex justify-center py-20">
          <Spinner size="lg" color="danger" />
        </div>
      )}

      {!isLoading && searchResults.length === 0 ? (
        <div className="text-center py-20 text-zinc-500 text-lg">
          Không tìm thấy kết quả nào cho "{query}" trong mục này.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {searchResults.map((item) => renderCard(item))}
        </div>
      )}

      <div ref={ref} className="w-full flex justify-center py-8 mt-4 h-20">
        {isFetchingNextPage ? (
          <Spinner color="danger" size="md" />
        ) : hasNextPage ? (
          <span className="text-zinc-600 text-sm animate-pulse">Cuộn để xem thêm...</span>
        ) : searchResults.length > 0 ? (
          <span className="text-zinc-700 text-sm">Đã hết kết quả.</span>
        ) : null}
      </div>
    </div>
  );
}
