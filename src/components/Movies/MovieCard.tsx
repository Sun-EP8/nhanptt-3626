import { Card, CardBody, CardFooter, Image } from "@heroui/react";
import type { IMovieCard } from "../../types";
import { SkeletonCard } from "./SkeletonCard";

interface IMovieCardProps {
  movie: IMovieCard | null;
  onClick?: (movie: IMovieCard) => void;
}

export default function MovieCard({ movie, onClick }: IMovieCardProps) {

  if (!movie) return <SkeletonCard/>;

  const imageUrl = `${import.meta.env.VITE_IMAGE_BASE_URL}${movie.poster_path}`;

  return (
    <Card
      isHoverable
      isPressable
      onClick={() => onClick?.(movie)}
      className="w-full h-full transition-all duration-300 border bg-white/40 backdrop-blur-md border-black/10 hover:border-black/20"
    >
      <CardBody className="overflow-hidden p-0 relative group">
        <Image
          alt={movie.title}
          className="w-full h-64 object-cover scale-105 group-hover:scale-120 transition-transform duration-300"
          src={imageUrl}
          fallbackSrc="https://via.placeholder.com/500x750"
        />
        <div className={`absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
      </CardBody>

        <CardFooter className="flex-col items-start gap-2 p-4 bg-white/60">
        <h3 className="font-semibold line-clamp-1 text-sm text-left max-w-full text-black">
          {movie.title}
        </h3>
        <div className="flex items-center justify-between w-full text-xs text-gray-700">
          <span>{movie.release_date?.split("-")[0]}</span>
          <span className="text-yellow-400">★ {movie.vote_average.toFixed(1)}</span>
        </div>
      </CardFooter>
    </Card>
  );
}
