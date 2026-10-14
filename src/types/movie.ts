import type { z } from 'zod';
import type {
  castMemberSchema,
  crewMemberSchema,
  movieDetailsSchema,
  recommendedMovieSchema,
  searchResultSchema,
  videoItemSchema,
  watchProviderCountrySchema,
  watchProviderItemSchema,
} from '../schemas/tmdb.schema';

export type CastMember = z.infer<typeof castMemberSchema>;
export type CrewMember = z.infer<typeof crewMemberSchema>;
export type VideoItem = z.infer<typeof videoItemSchema>;
export type RecommendedMovie = z.infer<typeof recommendedMovieSchema>;
export type WatchProviderItem = z.infer<typeof watchProviderItemSchema>;
export type WatchProviderCountry = z.infer<typeof watchProviderCountrySchema>;
export type SearchResult = z.infer<typeof searchResultSchema>;
export type MovieDetails = z.infer<typeof movieDetailsSchema>;
export type MovieDetailsModel = MovieDetails;
