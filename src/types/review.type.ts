export interface IAuthorDetails {
  name: string;
  username: string;
  avatar_path: string | null;
  rating: number | null;
}

export interface IMovieReview {
  id: string;
  author: string;
  author_details: IAuthorDetails;
  content: string;
  created_at: string;
  updated_at: string;
  url: string;
}

export interface IMovieReviewResponse {
  id: number;
  page: number;
  results: IMovieReview[];
  total_pages: number;
  total_results: number;
}
