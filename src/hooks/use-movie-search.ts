import { useInfiniteQuery } from '@tanstack/react-query';
import {
  hasActiveAdvancedFilters,
  type AdvancedFilterOptions,
  type SearchType,
} from '../schemas/search.schema';
import { unwrapApiResponse } from '../services/api-client';
import { fetchSearchResults } from '../services/tmdb.service';
import { tmdbKeys } from './query-keys';

export interface UseMovieSearchOptions {
  searchTerm: string;
  searchCategory: string;
  searchType: SearchType;
  advancedFilters?: AdvancedFilterOptions;
  region: string;
  enabled?: boolean;
}

export function useMovieSearch({
  searchTerm,
  searchCategory,
  searchType,
  advancedFilters,
  region,
  enabled = true,
}: UseMovieSearchOptions) {
  const isLocalLibrary = searchCategory === 'watchlist' || searchCategory === 'watched';
  const hasRemoteQuery =
    searchTerm.trim() !== '' ||
    (searchCategory !== '' && !isLocalLibrary) ||
    hasActiveAdvancedFilters(advancedFilters);

  return useInfiniteQuery({
    queryKey: tmdbKeys.search({
      searchTerm: searchTerm.trim(),
      searchCategory,
      searchType,
      advancedFilters,
      region,
    }),
    initialPageParam: 1,
    queryFn: async ({ pageParam, signal }) => {
      const response = await fetchSearchResults(
        {
          searchTerm,
          searchCategory,
          page: pageParam,
          searchType,
          advancedFilters,
          region,
        },
        signal
      );
      return unwrapApiResponse(response);
    },
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    enabled: enabled && hasRemoteQuery,
  });
}
