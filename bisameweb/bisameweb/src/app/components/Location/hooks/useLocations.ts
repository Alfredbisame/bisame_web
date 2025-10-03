import useSWR from 'swr';

export interface District {
  district: string;
  ads: number;
}

export interface Region {
  region: string;
  ads: number;
  districts: District[];
}

interface UseLocationsResult {
  data: Region[] | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    throw new Error(errorBody.message || 'Failed to fetch locations');
  }
  return res.json();
};

// Cache key for consistent caching
const LOCATIONS_CACHE_KEY = '/api/Locations';

// 24 hours in milliseconds
const CACHE_DURATION = 24 * 60 * 60 * 1000;

export function useLocations(): UseLocationsResult {
  const { data, error, isLoading, mutate } = useSWR<Region[]>(LOCATIONS_CACHE_KEY, fetcher, {
    // Cache configuration for 24 hours
    dedupingInterval: CACHE_DURATION, // Prevent duplicate requests within 24 hours
    refreshInterval: 0, // Disable automatic refresh
    revalidateOnFocus: false, // Don't revalidate when window gains focus
    revalidateOnReconnect: false, // Don't revalidate when reconnecting
    revalidateIfStale: false, // Don't revalidate if data is stale
    refreshWhenHidden: false, // Don't refresh when tab is hidden
    refreshWhenOffline: false, // Don't refresh when offline
    shouldRetryOnError: true, // Retry on error
    errorRetryCount: 3, // Retry up to 3 times
    errorRetryInterval: 5000, // Wait 5 seconds between retries
    // Keep data in cache for 24 hours
    keepPreviousData: true,
    // Custom cache provider configuration
    provider: () => new Map(),
  });

  return {
    data: data ?? null,
    loading: isLoading,
    error: error ? (error.message || 'Unknown error') : null,
    refetch: () => { mutate(); },
  };
} 


// import useSWR from 'swr';

// export interface District {
//   district: string;
//   ads: number;
// }

// export interface Region {
//   region: string;
//   ads: number;
//   districts: District[];
// }

// interface UseLocationsResult {
//   data: Region[] | null;
//   loading: boolean;
//   error: string | null;
//   refetch: () => void;
// }

// const fetcher = async (url: string) => {
//   const res = await fetch(url);
//   if (!res.ok) {
//     const errorBody = await res.json().catch(() => ({}));
//     throw new Error(errorBody.message || 'Failed to fetch locations');
//   }
//   return res.json();
// };

// export function useLocations(): UseLocationsResult {
//   const { data, error, isLoading, mutate } = useSWR<Region[]>('/api/Locations', fetcher, {
//     revalidateOnFocus: true,
//     shouldRetryOnError: true,
//   });

//   return {
//     data: data ?? null,
//     loading: isLoading,
//     error: error ? (error.message || 'Unknown error') : null,
//     refetch: () => { mutate(); },
//   };
// } 