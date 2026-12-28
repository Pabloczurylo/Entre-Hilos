import { useCallback, useEffect, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { AuthContext } from '../hooks/useAuth';
import { authApi } from '../services/authApi';
import { AuthUser } from '../types';
import {
  clearAuthSession,
  getAuthToken,
  getStoredUser,
  setAuthSession,
  UNAUTHORIZED_EVENT,
} from '../utils/tokenStorage';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();

  const [user, setUser] = useState<AuthUser | null>(() => {
    const token = getAuthToken();
    return token ? getStoredUser() : null;
  });

  // If we have a token but no cached user object, check before rendering
  const [isChecking, setIsChecking] = useState<boolean>(() => {
    const token = getAuthToken();
    return Boolean(token) && !getStoredUser();
  });

  const logout = useCallback(() => {
    clearAuthSession();
    setUser(null);
    queryClient.clear();
  }, [queryClient]);

  // Verify stored token with backend on initial load
  useEffect(() => {
    const token = getAuthToken();
    if (!token) return;

    let active = true;
    authApi
      .getMe()
      .then(({ user: remoteUser }) => {
        if (!active) return;
        setUser(remoteUser);
        setAuthSession(token, remoteUser);
      })
      .catch(() => {
        // 401 already clears session via apiClient event; avoid logging out on transient network hiccup
        if (!active) return;
        if (!getAuthToken()) {
          setUser(null);
        }
      })
      .finally(() => {
        if (active) setIsChecking(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // Listen for 401 responses across the app
  useEffect(() => {
    const handleUnauthorized = () => {
      setUser(null);
      queryClient.clear();
    };
    window.addEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
  }, [queryClient]);

  const loginWithGoogle = useCallback(async (credential: string) => {
    const session = await authApi.loginWithGoogle(credential);
    setAuthSession(session.token, session.user);
    setUser(session.user);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user && getAuthToken()),
      isChecking,
      loginWithGoogle,
      logout,
    }),
    [user, isChecking, loginWithGoogle, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
