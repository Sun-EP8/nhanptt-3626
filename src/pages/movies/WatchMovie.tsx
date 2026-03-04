import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Chip, Divider } from '@heroui/react';
import { Star, Calendar, Clock } from 'lucide-react';
import VideoPlayer from '../../components/Movies/VideoPlayer';
import { movieDetailApi } from '../../services/movie.service';
import { useLanguageStore } from '../../stores/languageStore';
import CommentSection from '../../components/Comment/CommentSection';
import type { IGenre, ITMDBVideo } from '../../types/movie.type';
import WatchlistButton from '../../components/WatchlistButton';
import { useTranslation } from 'react-i18next';

export default function WatchMoviePage() {
  const { id } = useParams();
  
  const { language } = useLanguageStore();
  const { t } = useTranslation(); 

  const { data: movie, isLoading } = useQuery({
    queryKey: ["detail-movie", id, language],
    queryFn: async () => movieDetailApi(id!),
  });

  const videoUrl = movie?.videos?.results?.find((v: ITMDBVideo) => v.type === 'Teaser')?.key 
    ? `${import.meta.env.VITE_VIDEO_BASE_URL}${movie.videos.results[0].key}`
    : '';

  if (isLoading) return <div className="p-10 text-center text-zinc-500">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-6 max-w-6xl animate-in fade-in duration-700">
      <section className="mb-8">
        <VideoPlayer url={videoUrl} />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold text-white tracking-tight leading-tight">
              {movie?.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3">
              <Chip size="sm" color="warning" variant="flat" startContent={<Star size={14} className="fill-warning" />}>
                {movie?.vote_average?.toFixed(1)}
              </Chip>
              <span className="text-zinc-500 flex items-center gap-1 text-sm">
                <Calendar size={14} /> {movie?.release_date?.split('-')[0]}
              </span>
              <span className="text-zinc-500 flex items-center gap-1 text-sm">
                <Clock size={14} /> {movie?.runtime} min
              </span>
              <WatchlistButton 
                movieId={movie.id}
                title={movie.title}
                posterPath={movie.poster_path}
                voteAverage={movie.vote_average}
                releaseDate={movie.release_date}
                className={"border-none"}
                mediaType="movie"
              />
            </div>
          </div>

          <p className="text-zinc-400 leading-relaxed text-base italic border-l-4 border-danger pl-4">
            {movie?.tagline}
          </p>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-white">{t('movies.content')}</h3>
            <p className="text-zinc-300 leading-7 text-justify">{movie?.overview}</p>
          </div>

          <Divider className="my-8 bg-zinc-800" />
          <CommentSection movieId={id!} />
        </div>

        <aside className="space-y-6">
          <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800">
            <h4 className="text-white font-bold mb-4">{ t("movies.genres") }</h4>
            <div className="flex flex-wrap gap-2">
              {movie?.genres?.map((g: IGenre) => (
                <Chip key={g.id} variant="bordered" size="sm" className="text-zinc-300 border-zinc-700">
                  {g.name}
                </Chip>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
