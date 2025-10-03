import useSWR from 'swr';
import { TrucksApiResponse } from './types';

const fetcher = (url: string) => fetch(url).then(res => {
  if (!res.ok) throw new Error('Network response was not ok');
  return res.json();
});

export function useTrucksData() {
  const { data, error, isLoading } = useSWR<TrucksApiResponse>('/api/PostForm/Repository/Trucks', fetcher);
  return { data, error, isLoading };
} 