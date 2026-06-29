import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { login as apiLogin, clearToken, fetchDashboard } from '../services/api';
import { APIError } from '../services/api';
import { tokenStorage } from '../utils/storage';
import type { DashboardResponse } from '../services/api';

interface AuthState {
  token: string | null;
  isAuthenticating: boolean;
  authError: string | null;
  dashboard: DashboardResponse | null;
  dashboardLoading: boolean;
  dashboardError: string | null;
  signIn: (username: string, password: string) => Promise<boolean>;
  clearError: () => void;
  signOut: () => Promise<void>;
  loadDashboard: () => Promise<void>;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);
  const [dashboardLoading, setDashboardLoading] = useState(false);
  const [dashboardError, setDashboardError] = useState<string | null>(null);
  const [bootstrapped, setBootstrapped] = useState(false);

  useEffect(() => {
    (async () => {
      const existing = await tokenStorage.get();
      if (existing) setToken(existing);
      setBootstrapped(true);
    })();
  }, []);

  const signIn = useCallback(async (username: string, password: string) => {
    setIsAuthenticating(true);
    setAuthError(null);
    try {
      const t = await apiLogin(username, password);
      setToken(t);
      return true;
    } catch (e) {
      const msg =
        e instanceof APIError
          ? e.message
          : e instanceof Error
            ? e.message
            : 'Unable to reach the server.';
      setAuthError(msg);
      return false;
    } finally {
      setIsAuthenticating(false);
    }
  }, []);

  const clearError = useCallback(() => setAuthError(null), []);

  const signOut = useCallback(async () => {
    await clearToken();
    setToken(null);
    setDashboard(null);
    setDashboardError(null);
  }, []);

  const loadDashboard = useCallback(async () => {
    setDashboardLoading(true);
    setDashboardError(null);
    try {
      const data = await fetchDashboard();
      setDashboard(data);
    } catch (e) {
      const msg =
        e instanceof APIError
          ? e.message
          : 'Failed to load dashboard data.';
      setDashboardError(msg);
      if (e instanceof APIError && e.status === 401) {
        await clearToken();
        setToken(null);
      }
    } finally {
      setDashboardLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      token,
      isAuthenticating,
      authError,
      dashboard,
      dashboardLoading,
      dashboardError,
      signIn,
      clearError,
      signOut,
      loadDashboard,
    }),
    [
      token,
      isAuthenticating,
      authError,
      dashboard,
      dashboardLoading,
      dashboardError,
      signIn,
      clearError,
      signOut,
      loadDashboard,
    ],
  );

  if (!bootstrapped) {
    return null;
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}