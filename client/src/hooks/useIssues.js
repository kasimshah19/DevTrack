import { useCallback, useEffect, useRef, useState } from 'react';
import { getIssues } from '../services/issue.service.js';

export function useIssues(filters) {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const requestIdRef = useRef(0);

  const filterKey = JSON.stringify(filters);

  const fetchList = useCallback(async () => {
    const currentRequestId = ++requestIdRef.current;
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    try {
      const parsedFilters = JSON.parse(filterKey);
      const res = await getIssues(parsedFilters, controller.signal);
      if (currentRequestId !== requestIdRef.current) return;
      setItems(res.data.items);
      setPagination(res.data.pagination);
    } catch (err) {
      if (err?.name === 'CanceledError' || currentRequestId !== requestIdRef.current) return;
      setError(err.message || 'Failed to load issues');
    } finally {
      if (currentRequestId === requestIdRef.current) {
        setLoading(false);
      }
    }

    return () => controller.abort();
  }, [filterKey]);

  useEffect(() => {
    const abort = fetchList();
    return () => {
      if (typeof abort === 'function') abort();
    };
  }, [fetchList]);

  return { items, pagination, loading, error, refetch: fetchList };
}
