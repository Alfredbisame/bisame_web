import useSWR from 'swr';
import { MotorbikeApiResponse } from './types';

interface MotorbikeDataError {
  status?: number;
  message: string;
  originalError?: unknown;
}

const fetcher = async (url: string) => {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      let message = 'An error occurred while fetching motorbike data.';
      const status = res.status;
      if (status === 404) message = 'Motorbike data not found (404).';
      else if (status === 401) message = 'You are not authorized to access this resource (401).';
      else if (status === 500) message = 'A server error occurred (500).';
      const error = new Error(message) as Error & { status: number };
      error.status = status;
      throw error;
    }
    return res.json();
  } catch (err: unknown) {
    // Re-throw if it's already our custom error with status
    if (err instanceof Error && 'status' in err) throw err;
    
    if (err instanceof TypeError) {
      const error = new Error('Network error: Unable to connect to the server.') as Error & { originalError: TypeError };
      error.originalError = err;
      throw error;
    }
    
    const error = new Error('Unexpected error occurred while fetching motorbike data.') as Error & { originalError: unknown };
    error.originalError = err;
    throw error;
  }
};

export function useMotorbikeData() {
  const { data, error, isLoading } = useSWR<MotorbikeApiResponse, MotorbikeDataError>('/api/PostForm/Repository/Motorcycles', fetcher);
  let errorInfo: MotorbikeDataError | undefined = undefined;
  if (error) {
    errorInfo = {
      status: error.status,
      message: error.message || 'An unknown error occurred.',
      originalError: error.originalError,
    };
  }
  return { data, error: errorInfo, isLoading };
}
