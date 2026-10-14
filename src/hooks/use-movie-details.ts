import { useQuery } from '@tanstack/react-query';
import { unwrapApiResponse } from '../services/api-client';
import { getMovieById } from '../services/tmdb.service';
import { tmdbKeys } from './query-keys';

export function useMovieDetails(movieId: number | null) {
  const isValidId = movieId !== null && Number.isInteger(movieId) && movieId > 0;

  return useQuery({
    queryKey: tmdbKeys.movie(isValidId ? movieId : 0),
    queryFn: async ({ signal }) => {
      if (!isValidId) {
        throw new Error('Invalid movie ID.');
      }
      const response = await getMovieById(movieId, signal);
      return unwrapApiResponse(response);
    },
    enabled: isValidId,
  });
}
