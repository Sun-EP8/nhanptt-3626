import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  Button,
  Image,
  Chip,
  Tabs,
  Tab,
  Skeleton,
  ScrollShadow,
  useDisclosure
} from "@heroui/react";
import { 
  Play, 
  Star, 
  Clock, 
  Share2, 
  Youtube,
} from "lucide-react";
import { creditsMovieApi, movieDetailApi, relatedMoviesApi, reviewsMovieApi } from "../../services/movie.service";
import { SkeletonDetail } from "../../components/Movies/SkeletonDetail";
import type { ICastMember, IGenre, ITMDBVideo, IMovieReview } from "@/types";
import { MovieSlider } from "../../components/Movies/MovieSlider";
import { useTranslation } from "react-i18next";
import { useLanguageStore } from "../../stores/languageStore";
import WatchlistButton from "../../components/WatchlistButton";
import { TrailerModal } from "../../components/Movies/TrailerMovie";


export default function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  const { language } = useLanguageStore();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  
  const { data: movie, isLoading: isMovieLoading } = useQuery({
    queryKey: ["detail-movie", id, language],
    queryFn: async () => movieDetailApi(id!),
  });
  
  const { data: reviewsData, isLoading: isReviewsLoading } = useQuery({
    queryKey: ["movie-reviews", id, language],
    queryFn: async () => reviewsMovieApi(id!),
  });

  const { data: creditsData, isLoading: isCreditsLoading } = useQuery({
    queryKey: ["movie-credits", id, language],
    queryFn: async () => creditsMovieApi(id!),
  });

  const { data: similarMoviesData, isLoading: isSimilarMoviesLoading } = useQuery({
    queryKey: ["similar-movies", id, language],
    queryFn: async () => relatedMoviesApi(id!),
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

    const handleOpenTrailer = () => {
    const videos = movie.videos?.results || [];
    const officialTrailer = videos.find((vid: ITMDBVideo) => vid.type === "Trailer");
    
    setTrailerKey(officialTrailer ? officialTrailer.key : (videos[0]?.key || null));
    onOpen();
  };

  if (isMovieLoading) return <SkeletonDetail />;
  if (!movie) return <div className="text-white text-center pt-20">Movie not found</div>;

  const watchMovie = () => {
    navigate(`/movie/${id}/watch`);
  }

  return (
    <div className="min-h-screen bg-black text-white pb-20">

      <div className="relative w-full h-[40vh] md:h-[60vh] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${'https://image.tmdb.org/t/p/w500' + movie?.backdrop_path})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
      </div>

      <div className="container mx-auto px-4 -mt-32 relative z-10">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="w-1/4 md:w-1/3 lg:w-1/4 flex-shrink-0">
            <Image
              src={import.meta.env.VITE_IMAGE_BASE_URL + movie?.poster_path}
              alt={movie.title}
              className="w-full h-auto rounded-xl shadow-[0_0_50px_rgba(229,9,20,0.4)] border border-zinc-800"
              classNames={{ wrapper: "w-full" }}
            />
          </div>

          <div className="w-3/4 space-y-6 pt-4 md:pt-12 flex flex-col">

            <div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-2">
                {movie.title}
              </h1>
              {movie.tagline && (
                <p className="text-lg text-zinc-400 italic font-light">
                  "{movie.tagline}"
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Chip 
                startContent={<Star size={14} className="text-yellow-400 fill-yellow-400" />} 
                variant="flat" 
                color="warning"
                className="pl-1"
              >
                {movie.vote_average.toFixed(1)} IMDB
              </Chip>
              <Chip variant="dot" color="default" className="text-zinc-300 border-zinc-600">
                {movie.release_date.split("-")[0]}
              </Chip>
              <Chip startContent={<Clock size={14} />} variant="light" className="text-zinc-300">
                {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
              </Chip>
              {movie?.genres.map((g: IGenre) => (
                <Chip key={g.id} variant="bordered" className="text-zinc-400 border-zinc-700">
                  {g.name}
                </Chip>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 py-2">
              <Button 
                size="lg" 
                radius="full"
                className="font-bold px-8 shadow-lg shadow-danger/40 bg-[#ee1e1e] text-white"
                startContent={<Play fill="currentColor" />}
                onClick={watchMovie}
              >
                { t("movies.play_now") }
              </Button>
              <Button 
                variant="bordered" 
                size="lg" 
                radius="full"
                className="border-zinc-500 text-white font-semibold hover:bg-white hover:text-black"
                startContent={<Youtube />}
                onPress={handleOpenTrailer}
              >
                { t('movies.trailer') }
              </Button>
              <WatchlistButton 
                movieId={movie.id}
                title={movie.title}
                posterPath={movie.poster_path}
                voteAverage={movie.vote_average}
                releaseDate={movie.release_date}
                mediaType="movie"
                variant="full"
              />
              <Button isIconOnly radius="full" variant="flat" className="bg-zinc-800 text-white">
                <Share2 />
              </Button>
            </div>

            <div className="flex-1 mt-8">
              <Tabs 
                aria-label="Options" 
                variant="underlined"
                classNames={{
                  cursor: "w-full bg-danger",
                  tabContent: "group-data-[selected=true]:text-danger text-zinc-400 text-lg font-medium"
                }}
              >
                <Tab key="overview" title={t("movies.overview")}>
                  <div className="pt-4 text-zinc-300 leading-relaxed text-lg max-w-4xl">
                    {movie.overview}
                  </div>
                </Tab>
                <Tab key="cast"  title={t("movies.actors")}>
                  <ScrollShadow orientation="horizontal" className="pt-4 pb-4 w-full custom-scrollbar">
                    <div className="flex gap-4">
                      {isCreditsLoading ? (
                        <>
                          {[...Array(5)].map((_, index) => (
                            <div key={index} className="w-24 flex-shrink-0">
                              <Skeleton className="w-24 h-32 rounded-lg mb-2 bg-zinc-800" />
                              <Skeleton className="w-full h-4 rounded-lg bg-zinc-800" />
                            </div>
                          ))}
                        </>
                      ) : (
                        creditsData && creditsData.cast.map((actor: ICastMember) => (
                          <div key={actor.id} className="w-24 flex-shrink-0">
                            <Image
                              src={import.meta.env.VITE_IMAGE_BASE_URL + actor.profile_path}
                              alt={actor.name}
                              className="w-24 h-32 rounded-lg object-cover mb-2"
                              classNames={{ wrapper: "w-24 h-32" }}
                            />
                            <p className="text-sm text-white font-medium">{actor.name}</p>
                            <p className="text-xs text-zinc-400">{actor.character}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </ScrollShadow>
                </Tab>
              </Tabs>
            </div>

          </div>
        </div>

        <MovieSlider 
          title={t('movies.similar_list')} 
          movies={similarMoviesData?.results || []} 
          isLoading={isSimilarMoviesLoading}
          className='max-w-full px-[0px]'
        />

        <div>
          <h2 className="text-3xl font-bold mt-12 mb-6">{t('movies.reviews')}</h2>
          <div className="pt-4 text-zinc-500 italic max-h-[40vh] overflow-y-auto space-y-6">
            {isReviewsLoading ? (
              <div className="animate-pulse">
                <div className="h-4 bg-zinc-800 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-zinc-800 rounded w-1/2"></div>
              </div>
            ) : reviewsData && reviewsData.results.length > 0 ? (
              reviewsData.results.map((review: IMovieReview) => (
                <div key={review.id} className="mb-4">
                  <p className="text-white font-semibold">{review.author}</p>
                  <p className="text-sm text-zinc-400">{review.content}</p>
                </div>
              ))
            ) : (
              t('no_data')
            )}
          </div>
          <TrailerModal 
            isOpen={isOpen} 
            onOpenChange={onOpenChange} 
            youtubeKey={trailerKey} 
          />
        </div>
      </div>
    </div>
  );
}
