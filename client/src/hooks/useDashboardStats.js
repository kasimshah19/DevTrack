import { useCallback, useEffect, useRef, useState } from 'react';
import { getDashboardStats } from '../services/dashboard.service.js';

const AUTO_REFRESH_MS = 60000;

export function useDashboardStats(scope = 'all') {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const requestIdRef = useRef(0);
  const hasDataRef = useRef(false);

  const fetchStats = useCallback(async () => {
    const currentId = ++requestIdRef.current;
    const controller = new AbortController();

    if (hasDataRef.current) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const res = await getDashboardStats({ scope }, controller.signal);
      if (currentId !== requestIdRef.current) return;
      setData(res.data);
      hasDataRef.current = true;
      setLastUpdated(new Date());
    } catch (err) {
      if (err?.name === 'CanceledError' || currentId !== requestIdRef.current) return;
      setError(err.message || 'Failed to load dashboard statistics');
    } finally {
      if (currentId === requestIdRef.current) {
        setLoading(false);
        setRefreshing(false);
      }
    }

    return () => controller.abort();
  }, [scope]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        fetchStats();
      }
    }, AUTO_REFRESH_MS);

    return () => clearInterval(interval);
  }, [fetchStats]);

  return { data, loading, refreshing, error, lastUpdated, refetch: fetchStats };
}
