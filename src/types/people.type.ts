export interface IPersonBase {
  id: number;
  name: string;
  original_name: string;
  profile_path: string | null;
  gender: number; // 1: Nữ, 2: Nam, 0: Khác
  known_for_department: string;
  popularity: number;
  adult: boolean;
}

export interface IMediaItem {
  id: number;
  media_type: "movie" | "tv" | "person";
  adult: boolean;
  backdrop_path: string | null;
  poster_path: string | null;
  genre_ids: number[];
  original_language: string;
  overview: string;
  vote_average: number;
  vote_count: number;
  title?: string;
  original_title?: string;
  release_date?: string;
  
  name?: string;
  original_name?: string;
  first_air_date?: string;
  
  video?: boolean;
}

export interface IPerson extends IPersonBase {
  known_for: IMediaItem[];
}

export interface ICastMember extends IPersonBase {
  cast_id: number;
  character: string;
  credit_id: string;
  order: number;
}

export interface ICrewMember extends IPersonBase {
  credit_id: string;
  department: string;
  job: string;
}

export interface IPeopleResponse {
  page: number;
  results: IPerson[];
  total_pages: number;
  total_results: number;
}

export interface ICreditsResponse {
  id: number;
  cast: ICastMember[];
  crew: ICrewMember[];
}
