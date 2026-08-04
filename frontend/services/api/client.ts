import { API_BASE_URL } from '@/constants';
import type { ApiErrorPayload } from '@/types';
import { ApiError } from '@/utils';

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
};

function buildUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}

async function parseError(response: Response): Promise<ApiError> {
  let payload: ApiErrorPayload | undefined;

  try {
    payload = (await response.json()) as ApiErrorPayload;
  } catch {
    payload = undefined;
  }

  const messageFromPayload = Array.isArray(payload?.message)
    ? payload.message.join(', ')
    : payload?.message;

  return new ApiError(
    messageFromPayload || response.statusText || 'Request failed',
    response.status,
    payload,
  );
}

export async function apiClient<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, headers, ...rest } = options;

  const response = await fetch(buildUrl(path), {
    ...rest,
    headers: {
      Accept: 'application/json',
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    throw await parseError(response);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
