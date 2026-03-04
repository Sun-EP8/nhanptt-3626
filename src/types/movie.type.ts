export type TMDBShortBy = 
  | 'original_title.asc' | 'original_title.desc'
  | 'popularity.asc' | 'popularity.desc'
  | 'revenue.asc' | 'revenue.desc'
  | 'primary_release_date.asc' | 'primary_release_date.desc'
  | 'title.asc' | 'title.desc'
  | 'vote_average.asc' | 'vote_average.desc'
  | 'vote_count.asc' | 'vote_count.desc';

export type WatchMonetizationType = 'flatrate' | 'free' | 'ads' | 'rent' | 'buy';

export type VideoType = 'Trailer' | 'Teaser' | 'Clip' | 'Featurette' | 'Behind the Scenes' | 'Bloopers';

export interface ITMDBVideo {
  id: string;
  iso_639_1: string;
  iso_3166_1: string;
  key: string;
  name: string;
  official: boolean;
  published_at: string;
  site: "YouTube" | "Vimeo";
  size: 2160 | 1080 | 720 | 480;
  type: VideoType;
}
export interface IMovieCard {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  title: string;
  video: boolean;
  videos: {
    results: ITMDBVideo[] | null;
  };
  vote_average: number;
  vote_count: number;
}

export interface IMovieList {
  page: number;
  results: IMovieCard[];
  total_pages: number;
  total_results: number;
}

export interface IGenre {
  id: number;
  name: string;
}

export interface IProductionCompany {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
}

export interface IProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface ISpokenLanguage {
  english_name: string;
  iso_639_1: string;
  name: string;
}

export interface IMovieDetail extends IMovieCard {
  belongs_to_collection: null | object;
  budget: number;
  genres: IGenre[];
  homepage: string;
  imdb_id: string;
  production_companies: IProductionCompany[];
  production_countries: IProductionCountry[];
  revenue: number;
  runtime: number;
  spoken_languages: ISpokenLanguage[];
  status: string;
  tagline: string;
}

export interface IMovieDiscoverParams {
  page?: number;
  language?: string;
  region?: string;
  sort_by?: TMDBShortBy;
  certification?: string;
  'certification.gte'?: string;
  'certification.lte'?: string;
  certification_country?: string;
  include_adult?: boolean;
  include_video?: boolean;
  primary_release_year?: number;
  'primary_release_date.gte'?: string;
  'primary_release_date.lte'?: string;
  'release_date.gte'?: string;
  'release_date.lte'?: string;
  year?: number;
  'vote_average.gte'?: number;
  'vote_average.lte'?: number;
  'vote_count.gte'?: number;
  'vote_count.lte'?: number;
  'with_runtime.gte'?: number;
  'with_runtime.lte'?: number;
  with_genres?: string;
  without_genres?: string;
  with_keywords?: string;
  without_keywords?: string;
  with_companies?: string;
  without_companies?: string;
  with_cast?: string;
  with_crew?: string;
  with_people?: string;
  with_origin_country?: string;
  with_original_language?: string;
  watch_region?: string;
  with_watch_monetization_types?: string;
  with_watch_providers?: string;
  without_watch_providers?: string;
  with_release_type?: string;
}
