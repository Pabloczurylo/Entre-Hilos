import { ApiResponse } from '../types';
import {
  clearAuthSession,
  emitUnauthorized,
  getAuthToken,
} from '../../features/auth/utils/tokenStorage';

const BASE_URL = import.meta.env.VITE_API_URL || '/api';

export async function apiClient<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${BASE_URL}${normalizedEndpoint}`;
  const token = getAuthToken();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };

  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  let data: ApiResponse<T>;
  try {
    data = (await response.json()) as ApiResponse<T>;
  } catch {
    throw new Error('No se pudo interpretar la respuesta del servidor');
  }

  if (response.status === 401 && !normalizedEndpoint.startsWith('/auth/google')) {
    clearAuthSession();
    emitUnauthorized();
  }

  if (!response.ok || !data.success) {
    throw new Error(data.error || 'Ocurrió un error en la solicitud');
  }

  return data.data as T;
}
