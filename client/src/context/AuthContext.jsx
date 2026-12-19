import { createContext, useCallback, useEffect, useState } from 'react';
import api from '../services/api.js';

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('token')));

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    let active = true;
    api
      .get('/auth/me')
      .then((res) => {
        if (active) setUser(res.data.data.user);
      })
      .catch(() => {
        if (active) {
          localStorage.removeItem('token');
          setToken(null);
          setUser(null);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token]);

  const persistSession = useCallback((authToken, userData) => {
    localStorage.setItem('token', authToken);
    setToken(authToken);
    setUser(userData);
  }, []);

  const login = useCallback(
    async (credentials) => {
      const res = await api.post('/auth/login', credentials);
      const { token: authToken, user: userData } = res.data.data;
      persistSession(authToken, userData);
      return userData;
    },
    [persistSession]
  );

  const register = useCallback(
    async (payload) => {
      const res = await api.post('/auth/register', payload);
      const { token: authToken, user: userData } = res.data.data;
      persistSession(authToken, userData);
      return userData;
    },
    [persistSession]
  );

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
