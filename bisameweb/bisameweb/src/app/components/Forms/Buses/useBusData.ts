import { useState, useEffect, useCallback } from 'react';
import { BusApiResponse, UseBusDataResult } from './types';

const API_URL = '/api/PostForm/Repository/Buses';

export function useBusData(): UseBusDataResult {
  const [data, setData] = useState<BusApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL, {
        credentials: 'include',
      });
      if (!res.ok) {
        const errorBody = await res.json();
        throw new Error(errorBody.error || 'Failed to fetch bus data');
      }
      const json: BusApiResponse = await res.json();
      setData(json);
    } catch (err: any) {
      setError(err.message || 'Unknown error');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
} 