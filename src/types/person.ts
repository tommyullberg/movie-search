import type { z } from 'zod';
import type {
  personCastCreditSchema,
  personCrewCreditSchema,
  personDetailsSchema,
  personMovieCreditsSchema,
  personSearchResultSchema,
} from '../schemas/tmdb.schema';

export type PersonCastCredit = z.infer<typeof personCastCreditSchema>;
export type PersonCrewCredit = z.infer<typeof personCrewCreditSchema>;
export type PersonMovieCredits = z.infer<typeof personMovieCreditsSchema>;
export type PersonDetails = z.infer<typeof personDetailsSchema>;
export type PersonSearchResult = z.infer<typeof personSearchResultSchema>;
export type PersonDetailsModel = PersonDetails;
