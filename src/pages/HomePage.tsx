import { Button} from '@heroui/react';
import type { IMovieCard } from '../types';
import { useQuery } from '@tanstack/react-query';
import { popularMoviesApi, upcomingMoviesApi } from '../services/movie.service';
import BackgroundImage from '../assets/images/bg_movie.jpg';
import { t } from 'i18next';
import { MovieSlider } from '../components/Movies/MovieSlider';
import { useLanguageStore } from '../stores/languageStore';
import { popularPeopleApi } from '../services/people.service';
import { PeopleSlider } from '../components/People/PeopleSlider';

export default function HomePage() {
  const { language } = useLanguageStore();
  const { data, isLoading } = useQuery({
    queryKey: ['popularMovies',language],
    queryFn: () => popularMoviesApi({page: 1}),
  });

  const { data: peopleData, isLoading: isLoadingPeople } = useQuery({
    queryKey: ['trendingPeople', language],
    queryFn: () => popularPeopleApi(1),
  });

  const {data: upcomingData, isLoading: isLoadingUpcoming} = useQuery({
    queryKey: ['upcomingMovies', language],
    queryFn: () => upcomingMoviesApi({page: 1}),
  });

  const movies = (data?.results || data?.data?.results || []) as IMovieCard[];

  return (
    <div className="min-h-screen bg-black">
      <section className="relative h-[400px] flex items-center bg-gradient-to-r from-blue-600 to-purple-600 overflow-hidden">
        <img 
          src={BackgroundImage}
          alt="hero-bg" 
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-white">
          <h1 className="text-5xl font-bold tracking-tight mb-4">
            {t('home.hero.title')}
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-lg">
            {t('home.hero.subtitle')}
          </p>
          <Button 
            size="lg" 
            radius="full"
            className="font-semibold bg-[#ee1e1e] text-white"
          >
            {t('home.hero.cta')}
          </Button>
        </div>
      </section>

      <MovieSlider 
        title={t('home.trending.title')} 
        movies={movies} 
        isLoading={isLoading} 
      />

      <PeopleSlider 
        title={t('home.trending_people')}
        people={peopleData?.results || peopleData?.data?.results || []}
        isLoading={isLoadingPeople}
      />
      
      <MovieSlider 
        title={t('home.upcoming')} 
        movies={upcomingData?.results || upcomingData?.data?.results || []} 
        isLoading={isLoadingUpcoming} 
      />
    </div>
  );
}
