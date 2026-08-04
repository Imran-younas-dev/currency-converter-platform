export type ApiErrorPayload = {
  statusCode: number;
  message: string | string[];
  error?: string;
  path?: string;
  timestamp?: string;
};

export type ApiResponse<T> = {
  data: T;
};
