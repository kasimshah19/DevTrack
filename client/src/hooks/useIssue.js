import { useCallback, useEffect, useState } from 'react';
import { getIssue } from '../services/issue.service.js';

export function useIssue(id) {
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const fetchOne = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    setNotFound(false);

    try {
      const res = await getIssue(id);
      setIssue(res.data.issue);
    } catch (err) {
      if (err.status === 404 || err.status === 400) {
        setNotFound(true);
      }
      setError(err.message || 'Failed to load issue');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchOne();
  }, [fetchOne]);

  return { issue, setIssue, loading, error, notFound, refetch: fetchOne };
}
