import useSWR from 'swr';
import { FollowersResponse } from './types';

const fetcher = (url: string) => fetch(url).then(res => {
  if (!res.ok) throw new Error('Failed to fetch Followers data');
  return res.json();
});

export function useFollowersData() {
  const { data, error, isLoading, mutate } = useSWR('/api/Dashboard/Followers', fetcher, {
    dedupingInterval: 2 * 60 * 60 * 1000, // 2 hours
    revalidateIfStale: false,
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  });

  // No need to remap, just return as is
  return {
    data: data as FollowersResponse | null,
    loading: isLoading,
    error: error ? error.message : null,
    mutate,
  };
} 