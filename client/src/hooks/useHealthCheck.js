import { useCallback, useEffect, useState } from 'react';
import { fetchHealth } from '../services/health.service.js';

export function useHealthCheck() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastChecked, setLastChecked] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const payload = await fetchHealth();
      setHealth(payload.data);
      setLastChecked(new Date());
    } catch (err) {
      setHealth(null);
      setError(err.message || 'Cannot reach the server. Is the backend running?');
      setLastChecked(new Date());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { health, loading, error, lastChecked, refresh };
}
