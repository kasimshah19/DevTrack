import { createContext, useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'devtrack-theme';

// eslint-disable-next-line react-refresh/only-export-components
export const ThemeContext = createContext(null);

function getStoredTheme() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function getSystemTheme() {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

function applyTheme(storedTheme) {
  const resolved = storedTheme || getSystemTheme();
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.content = storedTheme || 'light dark';
  }
  document.documentElement.classList.toggle('dark', resolved === 'dark');
  return resolved;
}

export function ThemeProvider({ children }) {
  const [storedTheme, setStoredTheme] = useState(() => getStoredTheme());
  const [resolvedTheme, setResolvedTheme] = useState(() => applyTheme(getStoredTheme()));

  useEffect(() => {
    setResolvedTheme(applyTheme(storedTheme));
  }, [storedTheme]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = () => {
      if (!storedTheme) {
        setResolvedTheme(applyTheme(null));
      }
    };
    const handleStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        setStoredTheme(getStoredTheme());
      }
    };

    media.addEventListener('change', handleMediaChange);
    window.addEventListener('storage', handleStorage);
    return () => {
      media.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, [storedTheme]);

  const toggleTheme = useCallback(() => {
    const target = resolvedTheme === 'dark' ? 'light' : 'dark';
    const system = getSystemTheme();
    try {
      if (target === system) {
        localStorage.removeItem(STORAGE_KEY);
        setStoredTheme(null);
      } else {
        localStorage.setItem(STORAGE_KEY, target);
        setStoredTheme(target);
      }
    } catch {
      setStoredTheme(target);
    }
  }, [resolvedTheme]);

  return (
    <ThemeContext.Provider value={{ theme: resolvedTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
