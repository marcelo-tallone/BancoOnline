import { useEffect, useRef, useCallback, type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { setAuthHooks } from '../lib/api';

const INACTIVITY_TIMEOUT = 10 * 60 * 1000;

export default function RequireAuth({ children }: { children: ReactNode }) {
  const { user, getToken, logout } = useAuth();
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const resetTimer = useCallback(() => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => { logout(); }, INACTIVITY_TIMEOUT);
  }, [logout]);

  useEffect(() => {
    setAuthHooks(getToken, () => { logout(); });
  }, [getToken, logout]);

  useEffect(() => {
    if (!user) return;
    const events: (keyof WindowEventMap)[] = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll'];
    events.forEach(e => window.addEventListener(e, resetTimer));
    resetTimer();
    return () => {
      clearTimeout(timerRef.current);
      events.forEach(e => window.removeEventListener(e, resetTimer));
    };
  }, [user, resetTimer]);

  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
