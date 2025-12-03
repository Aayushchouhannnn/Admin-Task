import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { statsApi } from '../api/endpoints';
import { Stats, ApiError } from '../types';

export const useStats = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);

      const response = await statsApi.getStats();
      setStats(response.data);
    } catch (err) {
      const apiError = err as ApiError;
      toast.error(apiError.message || 'Failed to fetch statistics');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const refetch = () => {
    fetchStats();
  };

  return {
    stats,
    loading,
    refetch,
  };
};
