import { ReactNode, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { setAuthHooks } from '../lib/api';

export default function RequireAuth({ children }: { children: ReactNode }) {
  const { user, getToken, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    setAuthHooks(getToken, () => {
      logout();
    });
  }, [getToken, logout]);

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
