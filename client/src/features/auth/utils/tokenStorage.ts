import { AuthUser } from '../types';

const TOKEN_KEY = 'eh_auth_token_v1';
const USER_KEY = 'eh_auth_user_v1';

export const UNAUTHORIZED_EVENT = 'eh:unauthorized';

export function getAuthToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setAuthSession(token: string, user: AuthUser): void {
  try {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch {
    // Ignore storage errors
  }
}

export function getStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthUser>;
    if (!parsed || typeof parsed.email !== 'string') return null;
    return {
      sub: String(parsed.sub || ''),
      email: parsed.email,
      name: typeof parsed.name === 'string' ? parsed.name : 'Guada',
      picture: typeof parsed.picture === 'string' ? parsed.picture : undefined,
    };
  } catch {
    return null;
  }
}

export function clearAuthSession(): void {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function emitUnauthorized(): void {
  window.dispatchEvent(new CustomEvent(UNAUTHORIZED_EVENT));
}
