import { useQuery } from '@tanstack/react-query';
import { unwrapApiResponse } from '../services/api-client';
import { getSurprisePool } from '../services/tmdb.service';
import { tmdbKeys } from './query-keys';

export function useSurprisePool(source: string, region: string, enabled: boolean) {
  const isLocalLibrary = source === 'watchlist' || source === 'watched';

  return useQuery({
    queryKey: tmdbKeys.surprisePool(source, region),
    queryFn: async ({ signal }) => {
      const response = await getSurprisePool(source, region, signal);
      return unwrapApiResponse(response);
    },
    enabled: enabled && !isLocalLibrary,
  });
}
