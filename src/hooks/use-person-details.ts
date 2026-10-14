import { useQuery } from '@tanstack/react-query';
import { unwrapApiResponse } from '../services/api-client';
import { getPersonById } from '../services/tmdb.service';
import { tmdbKeys } from './query-keys';

export function usePersonDetails(personId: number | null) {
  const isValidId = personId !== null && Number.isInteger(personId) && personId > 0;

  return useQuery({
    queryKey: tmdbKeys.person(isValidId ? personId : 0),
    queryFn: async ({ signal }) => {
      if (!isValidId) {
        throw new Error('Invalid person ID.');
      }
      const response = await getPersonById(personId, signal);
      return unwrapApiResponse(response);
    },
    enabled: isValidId,
  });
}
