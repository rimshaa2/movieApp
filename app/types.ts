export interface Movie {
  title: string;
  year: string;
  genre?: string;
  posterUrl?: string;
  id: string;
  userId: string;
  cast: string;
  rating: string;
  createdAt: Date;
  plot: string;
  movieId?: string;
}

export interface MovieDetails extends Movie {
  Plot: string;
  Actors: string;
  Genre: string;
  Director: string;
  imdbRating: string;
}
