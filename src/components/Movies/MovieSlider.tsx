import { ScrollShadow, Skeleton } from "@heroui/react";
import MovieCard from "./MovieCard";
import { useTranslation } from "react-i18next";
import type { IMovieCard } from "@/types";
import { useNavigate } from "react-router-dom";

interface IMovieSliderProps {
  title: string;
  movies: IMovieCard[] | null;
  isLoading: boolean;
  className?: string;
}

export const MovieSlider = ({ title, movies, isLoading, className }: IMovieSliderProps) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const gotoDetailMovie = (movie: IMovieCard) => {
    navigate(`/movie/${movie.id}`);
  }

  return (
    <section className={`max-w-7xl mx-auto px-6 py-8 ${className}`}>
      <h2 className="text-3xl font-bold mb-8 text-white">{title}</h2>
      
      <ScrollShadow 
        className="flex gap-5 overflow-x-auto pb-6 custom-scrollbar" 
        orientation="horizontal"
      >
        {isLoading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="rounded-lg flex-shrink-0 w-44 h-72" />
          ))
        ) : (movies?.length ?? 0) > 0 ? (
          movies?.map((movie) => (
            <div key={movie.id} className="flex-shrink-0 w-44 transition-transform hover:scale-105">
              <MovieCard movie={movie} onClick={gotoDetailMovie}/>
            </div>
          ))
        ) : (
          <div className="w-full flex justify-center items-center py-10">
            <p className="text-default-500">{t('home.trending.empty')}</p>
          </div>
        )}
      </ScrollShadow>
    </section>
  );
};
