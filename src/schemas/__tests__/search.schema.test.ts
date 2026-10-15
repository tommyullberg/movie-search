import { describe, expect, it } from 'vitest';
import {
  DEFAULT_ADVANCED_FILTERS,
  buildSearchParamsForUrl,
  hasActiveAdvancedFilters,
  parseSearchParamsFromUrl,
} from '../search.schema';

describe('search.schema URL helpers', () => {
  it('parses valid query parameters cleanly', () => {
    const params = new URLSearchParams(
      'q=Inception&type=movie&category=trending&genre=878&year=2010&minRating=8&sort=vote_average.desc&provider=8'
    );

    const parsed = parseSearchParamsFromUrl(params);

    expect(parsed).toEqual({
      searchTerm: 'Inception',
      searchType: 'movie',
      searchCategory: 'trending',
      advancedFilters: {
        genre: '878',
        year: '2010',
        minRating: 8,
        sortBy: 'vote_average.desc',
        watchProvider: '8',
      },
    });
  });

  it('falls back safely on invalid or tampered query parameters', () => {
    const params = new URLSearchParams(
      'type=invalid&category=unknown&genre=abc&year=99&minRating=-5&sort=bad&provider=hack'
    );

    const parsed = parseSearchParamsFromUrl(params);

    expect(parsed).toEqual({
      searchTerm: '',
      searchType: 'movie',
      searchCategory: '',
      advancedFilters: DEFAULT_ADVANCED_FILTERS,
    });
  });

  it('accepts "any" as a valid watch provider filter', () => {
    const params = new URLSearchParams('provider=any');
    const parsed = parseSearchParamsFromUrl(params);

    expect(parsed.advancedFilters.watchProvider).toBe('any');
  });

  it('omits default values when building URL search params', () => {
    const built = buildSearchParamsForUrl({
      searchTerm: '  Matrix  ',
      searchType: 'movie',
      searchCategory: '',
      advancedFilters: {
        genre: '28',
        year: '',
        minRating: 0,
        sortBy: 'popularity.desc',
        watchProvider: '',
      },
    });

    expect(built.toString()).toBe('q=Matrix&genre=28');
  });

  it('detects active advanced filters accurately', () => {
    expect(hasActiveAdvancedFilters(DEFAULT_ADVANCED_FILTERS)).toBe(false);
    expect(hasActiveAdvancedFilters({ ...DEFAULT_ADVANCED_FILTERS, genre: '35' })).toBe(true);
    expect(hasActiveAdvancedFilters({ ...DEFAULT_ADVANCED_FILTERS, minRating: 7 })).toBe(true);
    expect(
      hasActiveAdvancedFilters({ ...DEFAULT_ADVANCED_FILTERS, sortBy: 'revenue.desc' })
    ).toBe(true);
  });
});
