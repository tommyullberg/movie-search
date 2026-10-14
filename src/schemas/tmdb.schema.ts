import { z } from 'zod';

const nullableStringToEmpty = z
  .string()
  .nullish()
  .transform((value) => value ?? '');

const nullableStringToUndefined = z
  .string()
  .nullable()
  .transform((value) => value ?? undefined)
  .optional();

const nullableNumberToZero = z
  .number()
  .nullish()
  .transform((value) => value ?? 0);

export const castMemberSchema = z.object({
  id: z.number(),
  name: z.string(),
  character: nullableStringToEmpty,
  profile_path: z.string().nullable().default(null),
  order: nullableNumberToZero,
});

export const crewMemberSchema = z.object({
  id: z.number(),
  name: z.string(),
  job: nullableStringToEmpty,
  department: nullableStringToEmpty,
});

export const videoItemSchema = z.object({
  id: z.string(),
  key: z.string(),
  name: z.string(),
  site: z.string(),
  type: z.string(),
  official: z.boolean().default(false),
  published_at: z.string().optional(),
});

export const recommendedMovieSchema = z.object({
  id: z.number(),
  title: nullableStringToEmpty,
  poster_path: z.string().nullable().default(null),
  backdrop_path: z.string().nullable().default(null),
  release_date: nullableStringToEmpty,
  vote_average: nullableNumberToZero,
});

export const watchProviderItemSchema = z.object({
  logo_path: nullableStringToEmpty,
  provider_id: z.number(),
  provider_name: z.string(),
  display_priority: nullableNumberToZero,
});

export const watchProviderCountrySchema = z.object({
  link: z.string().optional(),
  flatrate: z.array(watchProviderItemSchema).optional(),
  free: z.array(watchProviderItemSchema).optional(),
  ads: z.array(watchProviderItemSchema).optional(),
  rent: z.array(watchProviderItemSchema).optional(),
  buy: z.array(watchProviderItemSchema).optional(),
});

export const knownForItemSchema = z.object({
  id: z.number(),
  title: z.string().optional(),
  name: z.string().optional(),
  release_date: z.string().optional(),
  poster_path: z.string().nullable().optional(),
});

export const searchResultSchema = z.object({
  adult: z.boolean().optional(),
  backdrop_path: nullableStringToUndefined,
  genre_ids: z.array(z.number()).optional(),
  id: z.number(),
  original_language: z.string().optional(),
  original_title: z.string().optional(),
  overview: nullableStringToUndefined,
  popularity: nullableNumberToZero,
  poster_path: nullableStringToUndefined,
  release_date: nullableStringToUndefined,
  title: z.string().optional(),
  name: z.string().optional(),
  profile_path: z.string().nullable().optional(),
  known_for_department: z.string().optional(),
  media_type: z.string().optional(),
  known_for: z.array(knownForItemSchema).optional(),
  video: z.boolean().optional(),
  vote_average: z.number().optional(),
  vote_count: z.number().optional(),
});

export const movieDetailsSchema = z.object({
  adult: z.boolean().default(false),
  backdrop_path: nullableStringToEmpty,
  belongs_to_collection: z
    .object({
      id: z.number(),
      name: z.string(),
      poster_path: nullableStringToEmpty,
      backdrop_path: nullableStringToEmpty,
    })
    .nullable()
    .default(null),
  budget: nullableNumberToZero,
  genres: z
    .array(
      z.object({
        id: z.number(),
        name: z.string(),
      })
    )
    .default([]),
  homepage: nullableStringToEmpty,
  id: z.number(),
  imdb_id: nullableStringToEmpty,
  original_language: nullableStringToEmpty,
  original_title: nullableStringToEmpty,
  overview: nullableStringToEmpty,
  popularity: nullableNumberToZero,
  poster_path: nullableStringToEmpty,
  production_companies: z
    .array(
      z.object({
        id: z.number(),
        logo_path: nullableStringToEmpty,
        name: z.string(),
        origin_country: nullableStringToEmpty,
      })
    )
    .default([]),
  production_countries: z
    .array(
      z.object({
        iso_3166_1: z.string(),
        name: z.string(),
      })
    )
    .default([]),
  release_date: nullableStringToEmpty,
  revenue: nullableNumberToZero,
  runtime: nullableNumberToZero,
  spoken_languages: z
    .array(
      z.object({
        english_name: nullableStringToEmpty,
        iso_639_1: z.string(),
        name: nullableStringToEmpty,
      })
    )
    .default([]),
  status: nullableStringToEmpty,
  tagline: nullableStringToEmpty,
  title: z.string(),
  video: z.boolean().default(false),
  vote_average: nullableNumberToZero,
  vote_count: nullableNumberToZero,
  credits: z
    .object({
      cast: z.array(castMemberSchema).default([]),
      crew: z.array(crewMemberSchema).default([]),
    })
    .optional(),
  videos: z
    .object({
      results: z.array(videoItemSchema).default([]),
    })
    .optional(),
  recommendations: z
    .object({
      results: z.array(recommendedMovieSchema).default([]),
    })
    .optional(),
  'watch/providers': z
    .object({
      results: z.record(z.string(), watchProviderCountrySchema).default({}),
    })
    .optional(),
});

export const personCastCreditSchema = z.object({
  id: z.number(),
  title: z.string().optional(),
  name: z.string().optional(),
  character: z.string().optional(),
  poster_path: z.string().nullable().default(null),
  release_date: z.string().optional(),
  first_air_date: z.string().optional(),
  vote_average: nullableNumberToZero,
  vote_count: nullableNumberToZero,
});

export const personCrewCreditSchema = z.object({
  id: z.number(),
  title: z.string().optional(),
  name: z.string().optional(),
  job: z.string().optional(),
  department: z.string().optional(),
  poster_path: z.string().nullable().default(null),
  release_date: z.string().optional(),
  first_air_date: z.string().optional(),
  vote_average: nullableNumberToZero,
  vote_count: nullableNumberToZero,
});

export const personMovieCreditsSchema = z.object({
  cast: z.array(personCastCreditSchema).default([]),
  crew: z.array(personCrewCreditSchema).default([]),
});

export const personDetailsSchema = z.object({
  id: z.number(),
  name: z.string(),
  biography: nullableStringToEmpty,
  birthday: z.string().nullable().default(null),
  deathday: z.string().nullable().default(null),
  place_of_birth: z.string().nullable().default(null),
  profile_path: z.string().nullable().default(null),
  known_for_department: nullableStringToEmpty,
  also_known_as: z.array(z.string()).default([]),
  imdb_id: z.string().nullable().default(null),
  popularity: nullableNumberToZero,
  movie_credits: personMovieCreditsSchema.default({ cast: [], crew: [] }),
  external_ids: z
    .object({
      imdb_id: z.string().nullable().optional(),
    })
    .optional(),
});

export const personSearchResultSchema = z.object({
  id: z.number(),
  name: z.string(),
  profile_path: z.string().nullable().default(null),
  known_for_department: nullableStringToEmpty,
  popularity: nullableNumberToZero,
  media_type: z.literal('person').optional(),
  known_for: z.array(knownForItemSchema).optional(),
});

export const keywordItemSchema = z.object({
  id: z.number(),
  name: z.string(),
});

export function createPaginatedResponseSchema<T extends z.ZodTypeAny>(itemSchema: T) {
  return z.object({
    page: z.number().default(1),
    results: z.array(itemSchema).default([]),
    total_pages: z.number().default(0),
    total_results: z.number().default(0),
  });
}

export const paginatedSearchResultSchema = createPaginatedResponseSchema(searchResultSchema);
export const paginatedPersonSearchSchema = createPaginatedResponseSchema(personSearchResultSchema);
export const paginatedKeywordSearchSchema = createPaginatedResponseSchema(keywordItemSchema);
