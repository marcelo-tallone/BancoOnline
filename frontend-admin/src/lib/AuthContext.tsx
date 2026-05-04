import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import * as authApi from './authApi';

interface User {
  id: string;
  username: string;
  rol: string;
  clienteId: string | null;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  getToken: () => string | null;
}

const AuthContext = createContext<AuthState | null>(null);

const STORAGE_KEY = 'tallone_auth';

function loadFromStorage(): { accessToken: string; refreshToken: string; user: User } | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveToStorage(accessToken: string, refreshToken: string, user: User) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ accessToken, refreshToken, user }));
}

function clearStorage() {
  localStorage.removeItem(STORAGE_KEY);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const stored = loadFromStorage();
  const [user, setUser] = useState<User | null>(stored?.user ?? null);
  const [accessToken, setAccessToken] = useState<string | null>(stored?.accessToken ?? null);
  const [refreshToken, setRefreshToken] = useState<string | null>(stored?.refreshToken ?? null);
  const [loading, setLoading] = useState(false);

  const login = useCallback(async (username: string, password: string) => {
    setLoading(true);
    try {
      const res = await authApi.login(username, password);
      setUser(res.user);
      setAccessToken(res.accessToken);
      setRefreshToken(res.refreshToken);
      saveToStorage(res.accessToken, res.refreshToken, res.user);
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    if (refreshToken) {
      await authApi.logout(refreshToken);
    }
    setUser(null);
    setAccessToken(null);
    setRefreshToken(null);
    clearStorage();
  }, [refreshToken]);

  const getToken = useCallback(() => accessToken, [accessToken]);

  useEffect(() => {
    if (!accessToken || !refreshToken) return;

    const interval = setInterval(async () => {
      try {
        const res = await authApi.refresh(refreshToken);
        setAccessToken(res.accessToken);
        setRefreshToken(res.refreshToken);
        if (user) saveToStorage(res.accessToken, res.refreshToken, user);
      } catch {
        setUser(null);
        setAccessToken(null);
        setRefreshToken(null);
        clearStorage();
      }
    }, 13 * 60 * 1000);

    return () => clearInterval(interval);
  }, [accessToken, refreshToken, user]);

  return (
    <AuthContext.Provider value={{ user, accessToken, loading, login, logout, getToken }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
}
