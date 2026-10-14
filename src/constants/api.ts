export const TMDB_API_BASE_URL = 'https://api.themoviedb.org/3' as const;
export const TMDB_DEFAULT_LANGUAGE = 'en-US' as const;
export const TMDB_REQUEST_TIMEOUT_MS = 10000;

export const TMDB_ENDPOINTS = {
  searchMovie: '/search/movie',
  searchPerson: '/search/person',
  searchKeyword: '/search/keyword',
  discoverMovie: '/discover/movie',
  trendingMovieWeek: '/trending/movie/week',
  nowPlayingMovies: '/movie/now_playing',
  popularMovies: '/movie/popular',
  topRatedMovies: '/movie/top_rated',
  upcomingMovies: '/movie/upcoming',
  movieDetails: (movieId: number): string => `/movie/${movieId}`,
  personDetails: (personId: number): string => `/person/${personId}`,
} as const;

export const TMDB_APPEND_TO_RESPONSE = {
  movieDetails: 'videos,credits,recommendations,watch/providers',
  personDetails: 'movie_credits,external_ids',
} as const;

export const TMDB_GENRES = [
  { id: 28, name: 'Action' },
  { id: 12, name: 'Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 99, name: 'Documentary' },
  { id: 18, name: 'Drama' },
  { id: 10751, name: 'Family' },
  { id: 14, name: 'Fantasy' },
  { id: 36, name: 'History' },
  { id: 27, name: 'Horror' },
  { id: 10402, name: 'Music' },
  { id: 9648, name: 'Mystery' },
  { id: 10749, name: 'Romance' },
  { id: 878, name: 'Science Fiction' },
  { id: 10770, name: 'TV Movie' },
  { id: 53, name: 'Thriller' },
  { id: 10752, name: 'War' },
  { id: 37, name: 'Western' },
] as const;

export const TMDB_STREAMING_PROVIDERS_SE = [
  { id: 8, name: 'Netflix' },
  { id: 1899, name: 'Max' },
  { id: 337, name: 'Disney+' },
  { id: 119, name: 'Prime Video' },
  { id: 1773, name: 'SkyShowtime' },
  { id: 76, name: 'Viaplay' },
  { id: 350, name: 'Apple TV+' },
  { id: 1944, name: 'TV4 Play' },
  { id: 493, name: 'SVT Play' },
] as const;
