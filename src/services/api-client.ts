import axios from 'axios';
import type { z } from 'zod';
import {
  TMDB_API_BASE_URL,
  TMDB_DEFAULT_LANGUAGE,
  TMDB_REQUEST_TIMEOUT_MS,
} from '../constants/api';
import type { ApiError, ApiResponse, TmdbErrorPayload } from '../types/api.types';

const apiReadAccessToken = import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN;

if (!apiReadAccessToken && !import.meta.env.VITEST) {
  console.error(
    'TMDB API read access token is not configured. Set VITE_TMDB_READ_ACCESS_TOKEN in .env.local.'
  );
}

export type QueryParams = Record<string, string | number | boolean | undefined>;

export interface RequestOptions<T> {
  params?: QueryParams;
  signal?: AbortSignal;
  schema?: z.ZodType<T>;
}

export const httpClient = axios.create({
  baseURL: TMDB_API_BASE_URL,
  timeout: TMDB_REQUEST_TIMEOUT_MS,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...(apiReadAccessToken ? { Authorization: `Bearer ${apiReadAccessToken}` } : {}),
  },
  params: {
    language: TMDB_DEFAULT_LANGUAGE,
  },
});

export function toApiError(err: unknown): ApiError {
  if (axios.isAxiosError<TmdbErrorPayload>(err)) {
    const statusCode = err.response?.status;
    const message =
      err.response?.data?.status_message ??
      (statusCode === 401
        ? 'Invalid or missing TMDB API token. Check VITE_TMDB_READ_ACCESS_TOKEN.'
        : err.message || 'Could not fetch data from TMDB.');

    return {
      status: 'error',
      message,
      statusCode,
    };
  }

  return {
    status: 'error',
    message: err instanceof Error ? err.message : 'An unexpected error occurred.',
  };
}

export function unwrapApiResponse<T>(response: ApiResponse<T>): T {
  if (response.status === 'error') {
    throw new Error(response.message);
  }
  return response.data;
}

function validatePayload<T>(data: unknown, schema?: z.ZodType<T>): ApiResponse<T> {
  if (!schema) {
    return { status: 'success', data: data as T };
  }

  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    return {
      status: 'error',
      message: 'Received unexpected data format from TMDB API.',
    };
  }

  return { status: 'success', data: parsed.data };
}

export async function get<T>(
  endpoint: string,
  options?: RequestOptions<T>
): Promise<ApiResponse<T>> {
  try {
    const response = await httpClient.get<unknown>(endpoint, {
      params: options?.params,
      signal: options?.signal,
    });
    return validatePayload<T>(response.data, options?.schema);
  } catch (err) {
    return toApiError(err);
  }
}

export async function post<Payload, Response>(
  endpoint: string,
  data: Payload,
  options?: RequestOptions<Response>
): Promise<ApiResponse<Response>> {
  try {
    const response = await httpClient.post<unknown>(endpoint, data, {
      params: options?.params,
      signal: options?.signal,
    });
    return validatePayload<Response>(response.data, options?.schema);
  } catch (err) {
    return toApiError(err);
  }
}

export async function patch<Payload, Response>(
  endpoint: string,
  data: Payload,
  options?: RequestOptions<Response>
): Promise<ApiResponse<Response>> {
  try {
    const response = await httpClient.patch<unknown>(endpoint, data, {
      params: options?.params,
      signal: options?.signal,
    });
    return validatePayload<Response>(response.data, options?.schema);
  } catch (err) {
    return toApiError(err);
  }
}

export async function del<Response = void>(
  endpoint: string,
  options?: RequestOptions<Response>
): Promise<ApiResponse<Response>> {
  try {
    const response = await httpClient.delete<unknown>(endpoint, {
      params: options?.params,
      signal: options?.signal,
    });
    return validatePayload<Response>(response.data, options?.schema);
  } catch (err) {
    return toApiError(err);
  }
}
