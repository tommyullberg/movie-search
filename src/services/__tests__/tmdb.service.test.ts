import { afterEach, describe, expect, it, vi } from 'vitest';
import { TMDB_APPEND_TO_RESPONSE, TMDB_ENDPOINTS } from '../../constants/api';
import * as apiClient from '../api-client';
import {
  fetchSearchResults,
  getMovieById,
  getPersonById,
  getSurprisePool,
} from '../tmdb.service';

describe('tmdb.service', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('queries searchMovie endpoint when searching movies', async () => {
    const getSpy = vi.spyOn(apiClient, 'get').mockResolvedValueOnce({
      status: 'success',
      data: {
        page: 1,
        total_pages: 3,
        total_results: 45,
        results: [{ id: 27205, title: 'Inception', popularity: 99 }],
      },
    });

    const response = await fetchSearchResults({
      searchTerm: 'Inception',
      searchCategory: '',
      page: 1,
      searchType: 'movie',
    });

    expect(getSpy).toHaveBeenCalledWith(
      TMDB_ENDPOINTS.searchMovie,
      expect.objectContaining({
        params: { query: 'Inception', include_adult: false, page: 1 },
      })
    );
    expect(response.status).toBe('success');
    if (response.status === 'success') {
      expect(response.data.results).toHaveLength(1);
      expect(response.data.totalPages).toBe(3);
    }
  });

  it('tags person search results with media_type="person"', async () => {
    vi.spyOn(apiClient, 'get').mockResolvedValueOnce({
      status: 'success',
      data: {
        page: 1,
        total_pages: 1,
        total_results: 1,
        results: [
          {
            id: 525,
            name: 'Christopher Nolan',
            profile_path: null,
            known_for_department: 'Directing',
            popularity: 50,
          },
        ],
      },
    });

    const response = await fetchSearchResults({
      searchTerm: 'Nolan',
      searchCategory: '',
      searchType: 'person',
    });

    expect(response.status).toBe('success');
    if (response.status === 'success') {
      expect(response.data.results[0]?.media_type).toBe('person');
    }
  });

  it('passes region when fetching nowplaying category', async () => {
    const getSpy = vi.spyOn(apiClient, 'get').mockResolvedValueOnce({
      status: 'success',
      data: {
        page: 1,
        total_pages: 2,
        total_results: 30,
        results: [],
      },
    });

    await fetchSearchResults({
      searchTerm: '',
      searchCategory: 'nowplaying',
      page: 1,
      region: 'US',
    });

    expect(getSpy).toHaveBeenCalledWith(
      TMDB_ENDPOINTS.nowPlayingMovies,
      expect.objectContaining({
        params: { page: 1, region: 'US' },
      })
    );
  });

  it('uses discoverMovie endpoint when advanced filters are active', async () => {
    const getSpy = vi.spyOn(apiClient, 'get').mockResolvedValueOnce({
      status: 'success',
      data: {
        page: 1,
        total_pages: 1,
        total_results: 5,
        results: [],
      },
    });

    await fetchSearchResults({
      searchTerm: '',
      searchCategory: '',
      page: 1,
      region: 'SE',
      advancedFilters: {
        genre: '28',
        year: '2024',
        minRating: 7,
        sortBy: 'vote_average.desc',
        watchProvider: '8',
      },
    });

    expect(getSpy).toHaveBeenCalledWith(
      TMDB_ENDPOINTS.discoverMovie,
      expect.objectContaining({
        params: {
          include_adult: false,
          page: 1,
          sort_by: 'vote_average.desc',
          with_genres: '28',
          primary_release_year: '2024',
          'vote_average.gte': 7,
          'vote_count.gte': 50,
          watch_region: 'SE',
          with_watch_monetization_types: 'flatrate|free|ads',
          with_watch_providers: '8',
        },
      })
    );
  });

  it('rejects invalid movie IDs without calling the API', async () => {
    const getSpy = vi.spyOn(apiClient, 'get');
    const response = await getMovieById(0);

    expect(getSpy).not.toHaveBeenCalled();
    expect(response).toEqual({ status: 'error', message: 'Invalid movie ID.' });
  });

  it('resolves imdb_id fallback from external_ids in getPersonById', async () => {
    const getSpy = vi.spyOn(apiClient, 'get').mockResolvedValueOnce({
      status: 'success',
      data: {
        id: 525,
        name: 'Christopher Nolan',
        biography: '',
        birthday: null,
        deathday: null,
        place_of_birth: null,
        profile_path: null,
        known_for_department: 'Directing',
        also_known_as: [],
        imdb_id: null,
        popularity: 50,
        movie_credits: { cast: [], crew: [] },
        external_ids: { imdb_id: 'nm0634240' },
      },
    });

    const response = await getPersonById(525);

    expect(getSpy).toHaveBeenCalledWith(
      TMDB_ENDPOINTS.personDetails(525),
      expect.objectContaining({
        params: { append_to_response: TMDB_APPEND_TO_RESPONSE.personDetails },
      })
    );
    expect(response.status).toBe('success');
    if (response.status === 'success') {
      expect(response.data.imdb_id).toBe('nm0634240');
    }
  });

  it('deduplicates movies across pages in getSurprisePool', async () => {
    vi.spyOn(apiClient, 'get')
      .mockResolvedValueOnce({
        status: 'success',
        data: {
          page: 1,
          total_pages: 3,
          total_results: 3,
          results: [
            { id: 1, title: 'Movie A', popularity: 10 },
            { id: 2, title: 'Movie B', popularity: 9 },
          ],
        },
      })
      .mockResolvedValueOnce({
        status: 'success',
        data: {
          page: 2,
          total_pages: 3,
          total_results: 3,
          results: [
            { id: 2, title: 'Movie B', popularity: 9 },
            { id: 3, title: 'Movie C', popularity: 8 },
          ],
        },
      })
      .mockResolvedValueOnce({
        status: 'success',
        data: {
          page: 3,
          total_pages: 3,
          total_results: 3,
          results: [],
        },
      });

    const response = await getSurprisePool('trending', 'SE');

    expect(response.status).toBe('success');
    if (response.status === 'success') {
      expect(response.data.map((m) => m.id)).toEqual([1, 2, 3]);
    }
  });
});
