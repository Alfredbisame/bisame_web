import { useState, useEffect, useCallback } from 'react';
import { MobilePhonesResponse, UsePhonesDataResponse } from './types';

const API_URL = '/api/PostForm/Repository/Phones';

export function usePhonesData(): UsePhonesDataResponse & { refetch: () => void } {
  const [data, setData] = useState<MobilePhonesResponse | undefined>(undefined);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isError, setIsError] = useState<boolean>(false);
  
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const res = await fetch(API_URL, { credentials: 'include' });
      if (!res.ok) {
        const errorBody = await res.json();
        throw new Error(errorBody.error || 'Failed to fetch phone data');
      }
      const json: MobilePhonesResponse = await res.json();
      setData(json);
    } catch (err) {
    console.error('Error fetching phone data:', err);
    setIsError(true);
    setData(undefined);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);
  
  return {
    data,
    isLoading,
    isError,
    refetch: fetchData,
  };
} 