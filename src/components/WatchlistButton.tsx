import { Button, Tooltip, addToast } from "@heroui/react";
import { Heart, Check, Plus, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";
import { useWatchlist } from "../hooks/useWatchList";
import type { MediaType } from "../services/watchList.service";
import { useTranslation } from "react-i18next";

interface WatchlistButtonProps {
  movieId: number;
  mediaType?: MediaType;
  title: string;
  posterPath: string;
  voteAverage: number;
  releaseDate?: string;
  
  variant?: "full" | "icon";
  className?: string;
}

export default function WatchlistButton({ 
  movieId, 
  mediaType = "movie", 
  title,
  posterPath,
  voteAverage,
  variant = "icon",
  className 
}: WatchlistButtonProps) {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { t } = useTranslation();
  
  const { isInList, isLoading, add, remove, isBusy  } = useWatchlist({
    movieId, 
    mediaType,
    title,
    posterPath,
    voteAverage
  });

  const handlePress = () => {
    if (!user) {
      addToast({
        title: t("auth.login.require"),
        description: t("auth.login.require_description"),
        color: "warning"
      });
      navigate("/auth/login", { state: { from: window.location.pathname } });
      return;
    }

    if (isInList) {
      remove({ id: movieId, type: mediaType });
    } else {
      add();
    }
  };

  const isPending = isLoading || isBusy;

  if (variant === "icon") {
    return (
      <Tooltip 
        content={isInList ? t("movies.clear_movie") : t("movies.add_to_list")}
        delay={500}
        closeDelay={0}
      >
        <Button
          isIconOnly
          radius="full"
          size="sm"
          variant="solid"
          color={isInList ? "danger" : "default"}
          className={`
            min-w-8 w-8 h-8 
            bg-black/60 backdrop-blur-md border border-white/20 
            hover:bg-black/80 hover:scale-110 transition-transform
            ${className}
          `}
          onPress={handlePress}
          isDisabled={isBusy}
        >
          {isBusy ? (
            <Loader2 className="w-4 h-4 animate-spin text-white/70" />
          ) : (
            <Heart 
              className={`w-4 h-4 transition-colors ${isInList ? "fill-current" : "text-white"}`} 
            />
          )}
        </Button>
      </Tooltip>
    );
  }

  return (
    <Button
      radius="full"
      size="lg"
      variant={isInList ? "bordered" : "solid"}
      className={`
        font-semibold min-w-[140px] shadow-lg
        ${isInList 
          ? "border-green-500 text-green-500 hover:bg-green-500/10" 
          : "bg-zinc-800 text-white hover:bg-zinc-700 shadow-zinc-900/20"
        } 
        ${className}
      `}
      onPress={handlePress}
      isDisabled={isPending}
      startContent={
        isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : (
          isInList ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />
        )
      }
    >
      {isInList ? t("movies.watchlist_added") : t("movies.watchlist.add")}
    </Button>
  );
}
