// Provides authentication state (user, token, login, logout) to the app. Implemented in Phase 2.
import { createContext, useState } from 'react';

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem('token');
    } catch {
      return null;
    }
  });

  const login = () => {
    // Implemented in Phase 2.
  };

  const logout = () => {
    try {
      localStorage.removeItem('token');
    } catch {
      // Ignore storage access errors.
    }
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>{children}</AuthContext.Provider>
  );
}
