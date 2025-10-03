import { useState, useCallback } from 'react';
import useSWR from 'swr';
import { Product } from '../types';

// Enhanced fetcher function with better error handling
const fetcher = async (url: string): Promise<Product[]> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status} - ${response.statusText}`);
    }
    
    const data = await response.json();

    // Validate and transform the data
    if (!Array.isArray(data)) {
      throw new Error('Invalid response format: expected array');
    }

    return data.map((item: Record<string, unknown>) => ({
      _id: item._id || { $oid: '' },
      pageid: typeof item.pageid === 'string' ? item.pageid : '',
      title: typeof item.title === 'string' ? item.title : '',
      category: typeof item.category === 'string' ? item.category : '',
      subcategory: typeof item.subcategory === 'string' ? item.subcategory : '',
      description: typeof item.description === 'string' ? item.description : '',
      price: typeof item.price === 'string' ? item.price : 'N/A',
      promoted: typeof item.promoted === 'string' ? item.promoted : '',
      location: typeof item.location === 'string' ? item.location : '',
      image: Array.isArray(item.image) ? item.image : [],
      pageview: typeof item.pageview === 'number' ? item.pageview : 0,
      info: {
        name: typeof item.info === 'object' && item.info !== null && 'name' in item.info && typeof item.info.name === 'string' ? item.info.name : '',
        date: typeof item.info === 'object' && item.info !== null && 'date' in item.info && typeof item.info.date === 'string' ? item.info.date : '',
      },
    } as Product));
  } catch (error) {
    clearTimeout(timeoutId);
    
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        throw new Error('Request timeout - please try again');
      }
      throw error;
    }
    
    throw new Error('An unexpected error occurred');
  }
};

export const useRelatedProducts = (subcategory?: string) => {
  const [retryCount, setRetryCount] = useState(0);
  const categoryName = subcategory || 'default';
  
  const { data: products, error, isLoading, mutate, isValidating } = useSWR(
    () => categoryName && categoryName !== 'default' 
      ? `/api/similarads?name=${encodeURIComponent(categoryName)}&location=Ghana` 
      : null,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateIfStale: false,
      dedupingInterval: 3600000, // 1 hour
      refreshInterval: 0, 
      refreshWhenHidden: false,
      refreshWhenOffline: false, 
      shouldRetryOnError: true,
      errorRetryCount: 3,
      errorRetryInterval: 5000, // 5 seconds between retries
      onErrorRetry: (error, key, config, revalidate, { retryCount }) => {
        // Don't retry on 404
        if (error?.status === 404) return;
        
        // Don't retry if we've exceeded max retries
        if (retryCount >= 3) return;
        
        // Exponential backoff
        const timeout = Math.min(1000 * Math.pow(2, retryCount), 30000);
        setTimeout(() => revalidate({ retryCount }), timeout);
      },
    }
  );

  const retry = useCallback(async () => {
    setRetryCount(prev => prev + 1);
    return mutate();
  }, [mutate]);

  const isRetrying = isValidating && !isLoading;

  return {
    products: products as Product[] | undefined,
    isLoading: isLoading || (retryCount === 0 && isValidating),
    isRetrying,
    error,
    retry,
    retryCount,
  };
};
