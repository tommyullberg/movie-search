import { getProvidersForRegion } from '../config/regions';
import { TMDB_APPEND_TO_RESPONSE, TMDB_ENDPOINTS } from '../constants/api';
import {
  hasActiveAdvancedFilters,
  type AdvancedFilterOptions,
  type SearchType,
} from '../schemas/search.schema';
import {
  movieDetailsSchema,
  paginatedKeywordSearchSchema,
  paginatedPersonSearchSchema,
  paginatedSearchResultSchema,
  personDetailsSchema,
} from '../schemas/tmdb.schema';
import type { ApiResponse, MovieDetails, PersonDetails, SearchResult } from '../types';
import { get, type QueryParams } from './api-client';

export interface SearchPageResult {
  page: number;
  results: SearchResult[];
  totalPages: number;
}

export interface SearchRequestParams {
  searchTerm: string;
  searchCategory: string;
  page?: number;
  searchType?: SearchType;
  advancedFilters?: AdvancedFilterOptions;
  region?: string;
}

function buildDiscoverParams(
  filters: AdvancedFilterOptions,
  page: number,
  region: string
): QueryParams {
  const params: QueryParams = {
    include_adult: false,
    page,
    sort_by: filters.sortBy || 'popularity.desc',
  };

  if (filters.genre) {
    params.with_genres = filters.genre;
  }
  if (filters.year) {
    params.primary_release_year = filters.year;
  }
  if (filters.minRating && filters.minRating > 0) {
    params['vote_average.gte'] = filters.minRating;
    params['vote_count.gte'] = 50;
  }
  if (filters.watchProvider) {
    params.watch_region = region;
    params.with_watch_monetization_types = 'flatrate|free|ads';
    if (filters.watchProvider === 'any') {
      const providers = getProvidersForRegion(region);
      params.with_watch_providers = providers.map((p) => p.id).join('|');
    } else {
      params.with_watch_providers = filters.watchProvider;
    }
  }

  return params;
}

function getCategoryEndpoint(category: string): string | null {
  switch (category) {
    case 'trending':
      return TMDB_ENDPOINTS.trendingMovieWeek;
    case 'nowplaying':
      return TMDB_ENDPOINTS.nowPlayingMovies;
    case 'popular':
      return TMDB_ENDPOINTS.popularMovies;
    case 'toprated':
      return TMDB_ENDPOINTS.topRatedMovies;
    case 'upcoming':
      return TMDB_ENDPOINTS.upcomingMovies;
    default:
      return null;
  }
}

export async function fetchSearchResults(
  params: SearchRequestParams,
  signal?: AbortSignal
): Promise<ApiResponse<SearchPageResult>> {
  const {
    searchTerm,
    searchCategory,
    page = 1,
    searchType = 'movie',
    advancedFilters,
    region = 'SE',
  } = params;

  const trimmedTerm = searchTerm.trim();

  if (trimmedTerm !== '') {
    if (searchType === 'person') {
      const response = await get(TMDB_ENDPOINTS.searchPerson, {
        params: {
          query: trimmedTerm,
          include_adult: false,
          page,
        },
        signal,
        schema: paginatedPersonSearchSchema,
      });

      if (response.status === 'error') return response;

      const mappedPeople: SearchResult[] = response.data.results.map((person) => ({
        ...person,
        media_type: 'person',
      }));

      return {
        status: 'success',
        data: {
          page: response.data.page,
          results: mappedPeople,
          totalPages: response.data.total_pages,
        },
      };
    }

    if (searchType === 'keyword') {
      const keywordResponse = await get(TMDB_ENDPOINTS.searchKeyword, {
        params: {
          query: trimmedTerm,
          page: 1,
        },
        signal,
        schema: paginatedKeywordSearchSchema,
      });

      if (keywordResponse.status === 'error') return keywordResponse;

      if (keywordResponse.data.results.length === 0) {
        return {
          status: 'success',
          data: { page, results: [], totalPages: 0 },
        };
      }

      const keywordIds = keywordResponse.data.results
        .slice(0, 3)
        .map((keyword) => keyword.id)
        .join('|');

      const discoverResponse = await get(TMDB_ENDPOINTS.discoverMovie, {
        params: {
          with_keywords: keywordIds,
          page,
          sort_by: 'popularity.desc',
        },
        signal,
        schema: paginatedSearchResultSchema,
      });

      if (discoverResponse.status === 'error') return discoverResponse;

      return {
        status: 'success',
        data: {
          page: discoverResponse.data.page,
          results: discoverResponse.data.results,
          totalPages: discoverResponse.data.total_pages,
        },
      };
    }

    const movieResponse = await get(TMDB_ENDPOINTS.searchMovie, {
      params: {
        query: trimmedTerm,
        include_adult: false,
        page,
      },
      signal,
      schema: paginatedSearchResultSchema,
    });

    if (movieResponse.status === 'error') return movieResponse;

    return {
      status: 'success',
      data: {
        page: movieResponse.data.page,
        results: movieResponse.data.results,
        totalPages: movieResponse.data.total_pages,
      },
    };
  }

  if (advancedFilters && hasActiveAdvancedFilters(advancedFilters)) {
    const discoverResponse = await get(TMDB_ENDPOINTS.discoverMovie, {
      params: buildDiscoverParams(advancedFilters, page, region),
      signal,
      schema: paginatedSearchResultSchema,
    });

    if (discoverResponse.status === 'error') return discoverResponse;

    return {
      status: 'success',
      data: {
        page: discoverResponse.data.page,
        results: discoverResponse.data.results,
        totalPages: discoverResponse.data.total_pages,
      },
    };
  }

  const endpoint = getCategoryEndpoint(searchCategory);
  if (!endpoint) {
    return {
      status: 'success',
      data: { page, results: [], totalPages: 0 },
    };
  }

  const categoryParams: QueryParams = { page };
  if (searchCategory === 'nowplaying') {
    categoryParams.region = region;
  }

  const categoryResponse = await get(endpoint, {
    params: categoryParams,
    signal,
    schema: paginatedSearchResultSchema,
  });

  if (categoryResponse.status === 'error') return categoryResponse;

  return {
    status: 'success',
    data: {
      page: categoryResponse.data.page,
      results: categoryResponse.data.results,
      totalPages: categoryResponse.data.total_pages,
    },
  };
}

export async function getMovieById(
  movieId: number,
  signal?: AbortSignal
): Promise<ApiResponse<MovieDetails>> {
  if (!Number.isInteger(movieId) || movieId <= 0) {
    return { status: 'error', message: 'Invalid movie ID.' };
  }

  return get(TMDB_ENDPOINTS.movieDetails(movieId), {
    params: {
      append_to_response: TMDB_APPEND_TO_RESPONSE.movieDetails,
    },
    signal,
    schema: movieDetailsSchema,
  });
}

export async function getPersonById(
  personId: number,
  signal?: AbortSignal
): Promise<ApiResponse<PersonDetails>> {
  if (!Number.isInteger(personId) || personId <= 0) {
    return { status: 'error', message: 'Invalid person ID.' };
  }

  const response = await get(TMDB_ENDPOINTS.personDetails(personId), {
    params: {
      append_to_response: TMDB_APPEND_TO_RESPONSE.personDetails,
    },
    signal,
    schema: personDetailsSchema,
  });

  if (response.status === 'error') return response;

  return {
    status: 'success',
    data: {
      ...response.data,
      imdb_id: response.data.imdb_id || response.data.external_ids?.imdb_id || null,
    },
  };
}

export async function getSurprisePool(
  chosenSource: string,
  region: string,
  signal?: AbortSignal
): Promise<ApiResponse<SearchResult[]>> {
  const isGenre = chosenSource.startsWith('genre_');
  const genreId = isGenre ? chosenSource.replace('genre_', '') : undefined;
  const searchCategory = isGenre ? '' : chosenSource;
  const advancedFilters = genreId ? { genre: genreId } : undefined;

  const responses = await Promise.all([
    fetchSearchResults({ searchTerm: '', searchCategory, page: 1, searchType: 'movie', advancedFilters, region }, signal),
    fetchSearchResults({ searchTerm: '', searchCategory, page: 2, searchType: 'movie', advancedFilters, region }, signal),
    fetchSearchResults({ searchTerm: '', searchCategory, page: 3, searchType: 'movie', advancedFilters, region }, signal),
  ]);

  const firstError = responses.find((res) => res.status === 'error');
  if (firstError && firstError.status === 'error') {
    return firstError;
  }

  const combined = responses.flatMap((res) => (res.status === 'success' ? res.data.results : []));
  const uniqueMap = new Map<number, SearchResult>();
  for (const movie of combined) {
    if (!uniqueMap.has(movie.id)) {
      uniqueMap.set(movie.id, movie);
    }
  }

  return {
    status: 'success',
    data: Array.from(uniqueMap.values()).slice(0, 50),
  };
}
