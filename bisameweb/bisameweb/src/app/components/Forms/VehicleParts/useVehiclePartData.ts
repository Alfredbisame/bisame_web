import useSWR from 'swr';
import { VehiclePartsApiResponse } from './types';

interface VehiclePartsDataError {
  status?: number;
  message: string;
  originalError?: unknown;
}

const fetcher = async (url: string) => {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      let message = 'An error occurred while fetching vehicle parts data.';
      const status = res.status;
      if (status === 404) message = 'Vehicle parts data not found (404).';
      else if (status === 401) message = 'You are not authorized to access this resource (401).';
      else if (status === 500) message = 'A server error occurred (500).';
      throw { status, message };
    }
    return res.json();
  } catch (err: unknown) {
    if (
      typeof err === 'object' &&
      err !== null &&
      'status' in err &&
      'message' in err &&
      typeof (err as { message: unknown }).message === 'string'
    ) {
      throw err as VehiclePartsDataError;
    }
    if (err instanceof TypeError) {
      throw { message: 'Network error: Unable to connect to the server.', originalError: err };
    }
    throw { message: 'Unexpected error occurred while fetching vehicle parts data.', originalError: err };
  }
};

export function useVehiclePartData() {
  const { data, error, isLoading } = useSWR<VehiclePartsApiResponse, VehiclePartsDataError>('/api/PostForm/Repository/VehicleParts', fetcher);
  let errorInfo: VehiclePartsDataError | undefined = undefined;
  if (error) {
    errorInfo = {
      status: error.status,
      message: error.message || 'An unknown error occurred.',
      originalError: error.originalError,
    };
  }
  return { data, error: errorInfo, isLoading };
}
