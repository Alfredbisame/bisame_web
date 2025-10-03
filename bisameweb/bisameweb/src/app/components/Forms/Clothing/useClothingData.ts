import useSWR from 'swr';
import { ClothingApiResponse } from './types';

class FetchError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.status = status;
  }
}

const fetcher = async (url: string): Promise<ClothingApiResponse> => {
  const res = await fetch(url);
  if (!res.ok) {
    let errorMsg = `An error occurred while fetching the data: ${res.statusText}`;
    try {
      const errorData = await res.json();
      errorMsg = errorData.error || errorMsg;
    } catch {
      // Ignore if response is not JSON
    }
    throw new FetchError(errorMsg, res.status);
  }
  return res.json();
};

export function useClothingData() {
  const { data, error, isLoading, mutate } = useSWR<ClothingApiResponse, FetchError>(
    '/api/PostForm/Repository/Clothing',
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