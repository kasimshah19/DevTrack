import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {
      // Ignore storage access failures in restricted environments.
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      return Promise.reject({
        message: 'Request timed out. Please try again.',
        status: 408,
        errors: [],
      });
    }

    if (!error.response) {
      return Promise.reject({
        message: 'Cannot reach the server. Is the backend running?',
        status: 0,
        errors: [],
      });
    }

    const { status, data } = error.response;
    if (status === 401) {
      try {
        localStorage.removeItem('token');
      } catch {
        // Ignore storage access failures.
      }

      const requestUrl = error.config?.url || '';
      const onPublicPath =
        typeof window !== 'undefined' &&
        (window.location.pathname === '/' ||
          window.location.pathname === '/login' ||
          window.location.pathname === '/register');
      const isAuthEndpoint =
        requestUrl.includes('/auth/login') || requestUrl.includes('/auth/register');

      if (typeof window !== 'undefined' && !onPublicPath && !isAuthEndpoint) {
        window.location.assign('/login');
      }
    }

    return Promise.reject({
      message: data?.message || 'An unexpected error occurred',
      status,
      errors: Array.isArray(data?.errors) ? data.errors : [],
    });
  }
);

export default api;
