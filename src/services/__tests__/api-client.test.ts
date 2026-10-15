import { AxiosError, AxiosHeaders } from 'axios';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { get, httpClient, toApiError, unwrapApiResponse } from '../api-client';

describe('api-client', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns ApiSuccessResponse when request succeeds and matches schema', async () => {
    const schema = z.object({ id: z.number(), title: z.string() });
    vi.spyOn(httpClient, 'get').mockResolvedValueOnce({
      data: { id: 550, title: 'Fight Club' },
    });

    const result = await get('/movie/550', { schema });

    expect(result).toEqual({
      status: 'success',
      data: { id: 550, title: 'Fight Club' },
    });
  });

  it('returns ApiError when response fails Zod schema validation', async () => {
    const schema = z.object({ id: z.number(), title: z.string() });
    vi.spyOn(httpClient, 'get').mockResolvedValueOnce({
      data: { id: 'not-a-number' },
    });

    const result = await get('/movie/550', { schema });

    expect(result.status).toBe('error');
    if (result.status === 'error') {
      expect(result.message).toContain('unexpected data format');
    }
  });

  it('normalizes Axios 401 errors into ApiError with statusCode', async () => {
    const axiosError = new AxiosError(
      'Request failed with status code 401',
      'ERR_BAD_REQUEST',
      undefined,
      undefined,
      {
        status: 401,
        statusText: 'Unauthorized',
        headers: new AxiosHeaders(),
        config: { headers: new AxiosHeaders() },
        data: {},
      }
    );

    vi.spyOn(httpClient, 'get').mockRejectedValueOnce(axiosError);

    const result = await get('/movie/popular');

    expect(result).toEqual({
      status: 'error',
      statusCode: 401,
      message: 'Invalid or missing TMDB API token. Check VITE_TMDB_READ_ACCESS_TOKEN.',
    });
  });

  it('uses TMDB status_message when provided in Axios error payload', () => {
    const axiosError = new AxiosError(
      'Request failed',
      'ERR_BAD_REQUEST',
      undefined,
      undefined,
      {
        status: 404,
        statusText: 'Not Found',
        headers: new AxiosHeaders(),
        config: { headers: new AxiosHeaders() },
        data: { status_message: 'The resource you requested could not be found.' },
      }
    );

    expect(toApiError(axiosError)).toEqual({
      status: 'error',
      statusCode: 404,
      message: 'The resource you requested could not be found.',
    });
  });

  it('normalizes non-Axios errors into ApiError', () => {
    expect(toApiError(new Error('Network offline'))).toEqual({
      status: 'error',
      message: 'Network offline',
    });
  });

  it('unwraps success responses and throws on error responses', () => {
    expect(unwrapApiResponse({ status: 'success', data: 42 })).toBe(42);
    expect(() =>
      unwrapApiResponse({ status: 'error', message: 'Boom', statusCode: 500 })
    ).toThrow('Boom');
  });
});
