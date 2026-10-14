export interface ApiSuccessResponse<T> {
  status: 'success';
  data: T;
}

export interface ApiError {
  status: 'error';
  message: string;
  statusCode?: number;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiError;

export interface TmdbErrorPayload {
  status_code?: number;
  status_message?: string;
  success?: boolean;
}
