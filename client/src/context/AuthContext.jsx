import { createContext, useCallback, useEffect, useState } from 'react';
import * as authService from '../services/auth.service.js';

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

function readStoredToken() {
  try {
    return localStorage.getItem('token');
  } catch {
    return null;
  }
}

function writeStoredToken(token) {
  try {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  } catch {
    // Ignore storage access failures in restricted environments.
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => readStoredToken());
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(() => Boolean(readStoredToken()));

  useEffect(() => {
    const initialToken = readStoredToken();
    if (!initialToken) {
      setIsLoading(false);
      return;
    }

    let active = true;
    authService
      .getCurrentUser()
      .then((res) => {
        if (active) {
          setUser(res.data.user);
        }
      })
      .catch(() => {
        if (active) {
          writeStoredToken(null);
          setToken(null);
          setUser(null);
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  // Keep auth state synchronized if token is removed or changed in another browser tab.
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key !== 'token') return;
      const nextToken = readStoredToken();
      if (!nextToken) {
        setToken(null);
        setUser(null);
      } else {
        setToken(nextToken);
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const persistSession = useCallback((authToken, userData) => {
    writeStoredToken(authToken);
    setToken(authToken);
    setUser(userData);
  }, []);

  const login = useCallback(
    async (credentials) => {
      const res = await authService.login(credentials);
      persistSession(res.data.token, res.data.user);
      return res.data.user;
    },
    [persistSession]
  );

  const register = useCallback(
    async (payload) => {
      const res = await authService.register(payload);
      persistSession(res.data.token, res.data.user);
      return res.data.user;
    },
    [persistSession]
  );

  const logout = useCallback(() => {
    writeStoredToken(null);
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(user && token),
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
