import useSWR from 'swr';
import { useEffect } from 'react';
import { KeyServiceResponse, ServiceSelection } from './types';

// Fetcher function for SWR
const fetcher = async (url: string): Promise<KeyServiceResponse> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

export const useKeyServiceData = (selectedService: ServiceSelection | null) => {
  // Build the URL with query parameters
  const buildUrl = (service: ServiceSelection): string => {
    const baseUrl = '/api/PostForm/KeyServices';
    const params = new URLSearchParams({
      main: service.category,
      sub: service.subcategory,
      child: service.childcategory
    });
    const url = `${baseUrl}?${params.toString()}`;
    console.log('KeyService API URL:', url);
    return url;
  };

  // Only fetch if we have all required service data
  const shouldFetch = selectedService && 
    selectedService.category && 
    selectedService.subcategory && 
    selectedService.childcategory;

  console.log('useKeyServiceData - selectedService:', selectedService);
  console.log('useKeyServiceData - shouldFetch:', shouldFetch);

  const url = shouldFetch ? buildUrl(selectedService) : null;
  
  // Create a unique key that includes category information to ensure revalidation on category changes
  const swrKey = shouldFetch ? `${url}-${selectedService?.category}-${selectedService?.subcategory}-${selectedService?.childcategory}` : null;

  const { data, error, isLoading, mutate } = useSWR<KeyServiceResponse>(
    swrKey,
    () => fetcher(url!),
    {
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
      dedupingInterval: 0, // Disable deduping to ensure fresh data on category changes
      errorRetryCount: 3,
      errorRetryInterval: 2000, // 2 seconds delay between retries
      revalidateIfStale: true,
      revalidateOnMount: true,
      keepPreviousData: false, // Don't keep previous data when fetching new data
      refreshInterval: 0, // Don't auto-refresh
    }
  );

  // Clear cache when service changes to ensure fresh data
  useEffect(() => {
    if (shouldFetch && selectedService) {
      console.log('useKeyServiceData - Service changed, clearing cache for:', {
        category: selectedService.category,
        subcategory: selectedService.subcategory,
        childcategory: selectedService.childcategory
      });
      // Clear any existing cache for this service and force revalidation
      mutate(undefined, { revalidate: true });
    }
  }, [selectedService?.category, selectedService?.subcategory, selectedService?.childcategory, shouldFetch, mutate]);

  return {
    data,
    error,
    isLoading,
    mutate,
    isReady: shouldFetch,
  };
}; 