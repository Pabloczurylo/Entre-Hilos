import { createContext, useContext } from 'react';
import { AuthUser } from '../types';

export interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isChecking: boolean;
  loginWithGoogle: (credential: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
