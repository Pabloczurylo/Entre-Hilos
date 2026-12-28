import { apiClient } from '../../../shared/services/api';
import { AuthSessionResponse, AuthUser } from '../types';

export const authApi = {
  loginWithGoogle: (credential: string) =>
    apiClient<AuthSessionResponse>('/auth/google', {
      method: 'POST',
      body: JSON.stringify({ credential }),
    }),

  getMe: () => apiClient<{ user: AuthUser }>('/auth/me'),
};
