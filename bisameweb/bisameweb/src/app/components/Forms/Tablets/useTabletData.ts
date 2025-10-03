import useSWR from 'swr';
import { TabletApiResponse } from './types';

// Define a custom error type to handle status and message more effectively
class FetchError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.status = status;
  }
}

const fetcher = async (url: string): Promise<TabletApiResponse> => {
  const res = await fetch(url);
  if (!res.ok) {
    let errorMsg = `An error occurred while fetching the data: ${res.statusText}`;
    try {
      const errorData = await res.json();
      errorMsg = errorData.message || errorMsg;
    } catch {
      // Ignore if response is not JSON
    }
    throw new FetchError(errorMsg, res.status);
  }
  return res.json();
};

export function useTabletData() {
  const { data, error, isLoading, mutate } = useSWR<TabletApiResponse, FetchError>(
    '/api/PostForm/Repository/Tablets',
    fetcher,
    {
      revalidateOnFocus: false,
      shouldRetryOnError: true,
      errorRetryCount: 3,
      errorRetryInterval: 2000,
    }
  );

  return {
    data,
    error,
    isLoading,
    mutate,
    isError: Boolean(error),
    errorMessage: error?.message,
    status: error?.status,
  };
}