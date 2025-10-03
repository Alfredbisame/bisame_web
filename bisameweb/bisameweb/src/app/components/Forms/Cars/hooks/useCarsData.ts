import useSWR from 'swr';
import type {
  CarModel,
  // CarMake,
  CarsDataResponse,
  CarsDataError,
  UseCarsDataReturn,
} from '../types';

// Fetcher function with error handling
const fetcher = async (url: string): Promise<CarsDataResponse> => {
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include', // Include cookies for authentication
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({
      error: `HTTP error! Status: ${response.status}`,
      code: 'FETCH_ERROR'
    }));
    
    throw new Error(JSON.stringify(errorData));
  }

  return response.json();
};

// Custom hook for fetching cars data
export const useCarsData = (): UseCarsDataReturn => {
  const { data, error, isLoading, isValidating, mutate } = useSWR<CarsDataResponse, Error>(
    '/api/PostForm/Repository/Cars',
    fetcher,
    {
      // SWR configuration options
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      dedupingInterval: 300000, // 5 minutes
      errorRetryCount: 3,
      errorRetryInterval: 1000,
      shouldRetryOnError: (error) => {
        // Don't retry on authentication errors
        if (error.message.includes('AUTH_TOKEN_MISSING') || 
            error.message.includes('Authentication failed')) {
          return false;
        }
        return true;
      },
    }
  );

  // Parse error if it's a JSON string
  const parsedError = error ? (() => {
    try {
      return JSON.parse(error.message) as CarsDataError;
    } catch {
      return { error: error.message, code: 'UNKNOWN_ERROR' } as CarsDataError;
    }
  })() : undefined;

  return {
    data,
    error: parsedError,
    isLoading,
    isValidating,
    mutate,
  };
};

// Helper functions to extract specific data from the response
export const useCarMakes = (): string[] => {
  const { data } = useCarsData();
  return data?.make.map(make => make.make) || [];
};

export const useCarModels = (selectedMake: string): CarModel[] => {
  const { data } = useCarsData();
  const makeData = data?.make.find(make => make.make === selectedMake);
  return makeData?.model || [];
};

export const useCarYears = (): string[] => {
  const { data } = useCarsData();
  return data?.year.map(year => year.year) || [];
};

export const useCarColors = (): string[] => {
  const { data } = useCarsData();
  return data?.color.map(color => color.color) || [];
};

export const useCarConditions = (): string[] => {
  const { data } = useCarsData();
  return data?.condition.map(condition => condition.condition) || [];
};

export const useCarExchangeOptions = (): string[] => {
  const { data } = useCarsData();
  return data?.exchange.map(exchange => exchange.exchange) || [];
};

export const useCarTransmissions = (): string[] => {
  const { data } = useCarsData();
  return data?.transmission.map(transmission => transmission.transmission) || [];
};

export const useCarFuelTypes = (): string[] => {
  const { data } = useCarsData();
  return data?.fuel.map(fuel => fuel.fuel) || [];
};

export const useCarDrivetrains = (): string[] => {
  const { data } = useCarsData();
  return data?.drivetrain.map(drivetrain => drivetrain.drivetrain) || [];
};