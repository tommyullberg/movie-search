import type { AdvancedFilterOptions, SearchType } from '../schemas/search.schema';

export interface SearchQueryKeyParams {
  searchTerm: string;
  searchCategory: string;
  searchType: SearchType;
  advancedFilters?: AdvancedFilterOptions;
  region: string;
}

export const tmdbKeys = {
  all: ['tmdb'] as const,
  searches: () => [...tmdbKeys.all, 'search'] as const,
  search: (params: SearchQueryKeyParams) => [...tmdbKeys.searches(), params] as const,
  movies: () => [...tmdbKeys.all, 'movie'] as const,
  movie: (movieId: number) => [...tmdbKeys.movies(), movieId] as const,
  people: () => [...tmdbKeys.all, 'person'] as const,
  person: (personId: number) => [...tmdbKeys.people(), personId] as const,
  surprisePools: () => [...tmdbKeys.all, 'surprise'] as const,
  surprisePool: (source: string, region: string) =>
    [...tmdbKeys.surprisePools(), source, region] as const,
};
