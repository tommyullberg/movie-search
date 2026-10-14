import { z } from 'zod';

export const searchTypeSchema = z.enum(['movie', 'person', 'keyword']);
export type SearchType = z.infer<typeof searchTypeSchema>;

export const searchCategorySchema = z.enum([
  '',
  'nowplaying',
  'trending',
  'popular',
  'toprated',
  'upcoming',
  'watchlist',
  'watched',
]);
export type SearchCategory = z.infer<typeof searchCategorySchema>;

export const sortBySchema = z.enum([
  'popularity.desc',
  'vote_average.desc',
  'primary_release_date.desc',
  'revenue.desc',
]);
export type SortByOption = z.infer<typeof sortBySchema>;

export const advancedFiltersSchema = z.object({
  genre: z.string().optional(),
  year: z.string().optional(),
  minRating: z.number().min(0).max(10).optional(),
  sortBy: sortBySchema.optional(),
  watchProvider: z.string().optional(),
});

export type AdvancedFilterOptions = z.infer<typeof advancedFiltersSchema>;

export const searchFormSchema = z.object({
  searchTerm: z.string().max(120, 'Search query is too long'),
  searchType: searchTypeSchema,
  genre: z.string(),
  year: z.string(),
  minRating: z.number().min(0).max(10),
  sortBy: sortBySchema,
  watchProvider: z.string(),
});

export type SearchFormValues = z.infer<typeof searchFormSchema>;

export const DEFAULT_ADVANCED_FILTERS: Required<AdvancedFilterOptions> = {
  genre: '',
  year: '',
  minRating: 0,
  sortBy: 'popularity.desc',
  watchProvider: '',
};

export interface ParsedSearchUrlState {
  searchTerm: string;
  searchType: SearchType;
  searchCategory: SearchCategory;
  advancedFilters: Required<AdvancedFilterOptions>;
}

const VALID_YEAR_PATTERN = /^\d{4}$/;
const VALID_NUMERIC_ID_PATTERN = /^\d+$/;

export function parseSearchParamsFromUrl(params: URLSearchParams): ParsedSearchUrlState {
  const rawQuery = (params.get('q') ?? '').trim().slice(0, 120);
  const parsedType = searchTypeSchema.safeParse(params.get('type') ?? 'movie');
  const searchType: SearchType = parsedType.success ? parsedType.data : 'movie';

  const parsedCategory = searchCategorySchema.safeParse(params.get('category') ?? '');
  const searchCategory: SearchCategory = parsedCategory.success ? parsedCategory.data : '';

  const rawGenre = params.get('genre') ?? '';
  const genre = VALID_NUMERIC_ID_PATTERN.test(rawGenre) ? rawGenre : '';

  const rawYear = params.get('year') ?? '';
  const year = VALID_YEAR_PATTERN.test(rawYear) ? rawYear : '';

  const rawMinRating = Number(params.get('minRating') ?? '0');
  const minRating =
    Number.isFinite(rawMinRating) && rawMinRating >= 0 && rawMinRating <= 10
      ? rawMinRating
      : 0;

  const parsedSort = sortBySchema.safeParse(params.get('sort') ?? 'popularity.desc');
  const sortBy: SortByOption = parsedSort.success ? parsedSort.data : 'popularity.desc';

  const rawProvider = params.get('provider') ?? '';
  const watchProvider =
    rawProvider === 'any' || VALID_NUMERIC_ID_PATTERN.test(rawProvider) ? rawProvider : '';

  return {
    searchTerm: rawQuery,
    searchType,
    searchCategory,
    advancedFilters: {
      genre,
      year,
      minRating,
      sortBy,
      watchProvider,
    },
  };
}

export function buildSearchParamsForUrl(state: Partial<ParsedSearchUrlState>): URLSearchParams {
  const next = new URLSearchParams();

  const trimmedQuery = state.searchTerm?.trim() ?? '';
  if (trimmedQuery) {
    next.set('q', trimmedQuery);
  }

  if (state.searchType && state.searchType !== 'movie') {
    next.set('type', state.searchType);
  }

  if (state.searchCategory) {
    next.set('category', state.searchCategory);
  }

  const filters = state.advancedFilters;
  if (filters) {
    if (filters.genre) next.set('genre', filters.genre);
    if (filters.year) next.set('year', filters.year);
    if (filters.minRating > 0) next.set('minRating', String(filters.minRating));
    if (filters.sortBy && filters.sortBy !== 'popularity.desc') {
      next.set('sort', filters.sortBy);
    }
    if (filters.watchProvider) next.set('provider', filters.watchProvider);
  }

  return next;
}

export function hasActiveAdvancedFilters(filters?: AdvancedFilterOptions): boolean {
  if (!filters) return false;
  return Boolean(
    filters.genre ||
      filters.year ||
      (filters.minRating && filters.minRating > 0) ||
      filters.watchProvider ||
      (filters.sortBy && filters.sortBy !== 'popularity.desc')
  );
}
