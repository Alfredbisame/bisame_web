import useSWR from 'swr';
import axios, { AxiosError } from 'axios';

export interface District {
  id: string;
  district: string;
}

export interface RegionData {
  region: string;
  total: number;
  districts: District[];
}

export interface UseLocationDataReturn {
  data: RegionData[] | undefined;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

// SWR fetcher function
const fetcher = async (url: string): Promise<RegionData[]> => {
  try {
    const response = await axios.get<RegionData[]>(url, {
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Validate response data structure
    if (!Array.isArray(response.data)) {
      throw new Error('Invalid data format: expected array of regions');
    }

    // Basic validation of each region object
    response.data.forEach((region, index) => {
      if (!region.region || typeof region.region !== 'string') {
        throw new Error(`Invalid region name at index ${index}`);
      }
      if (typeof region.total !== 'number') {
        throw new Error(`Invalid total count for region ${region.region}`);
      }
      if (!Array.isArray(region.districts)) {
        throw new Error(`Invalid districts array for region ${region.region}`);
      }
      
      // Validate district structure
      region.districts.forEach((district, districtIndex) => {
        if (!district.id || !district.district) {
          throw new Error(`Invalid district at index ${districtIndex} in region ${region.region}`);
        }
      });
    });

    return response.data;
  } catch (err) {
    console.error('Error fetching location data:', err);
    
    if (err instanceof AxiosError) {
      if (err.code === 'ECONNABORTED') {
        throw new Error('Request timeout. Please check your internet connection and try again.');
      } else if (err.response?.status === 401) {
        throw new Error('Authentication failed. Please log in again.');
      } else if (err.response?.status === 403) {
        throw new Error('Access denied. You do not have permission to access location data.');
      } else if (err.response?.status === 404) {
        throw new Error('Location service not found. Please contact support.');
      } else if (err.response?.status === 429) {
        throw new Error('Too many requests. Please wait a moment and try again.');
      } else if (err.response && err.response.status >= 500) {
        throw new Error('Server error. Please try again later.');
      } else if (err.response) {
        throw new Error(`Failed to fetch location data: ${err.response.data?.error || err.message}`);
      } else if (err.request) {
        throw new Error('Network error. Please check your internet connection.');
      } else {
        throw new Error('Failed to fetch location data. Please try again.');
      }
    } else if (err instanceof Error) {
      throw err;
    } else {
      throw new Error('An unexpected error occurred while fetching location data.');
    }
  }
};

export const useLocationData = (): UseLocationDataReturn => {
  const { data, error, isLoading, mutate } = useSWR<RegionData[]>(
    '/api/PostForm/Location',
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      refreshInterval: 0, // No automatic refresh
      dedupingInterval: 2000, // Dedupe requests within 2 seconds
      errorRetryInterval: 5000, // Retry failed requests after 5 seconds
      errorRetryCount: 3, // Maximum 3 retries
    }
  );

  return {
    data,
    loading: isLoading,
    error: error?.message || null,
    refetch: () => mutate(),
  };
};

// Helper function to get all districts across all regions
export const getAllDistricts = (data: RegionData[] | undefined): (District & { region: string })[] => {
  if (!data) return [];
  
  return data.flatMap(region => 
    region.districts.map(district => ({
      ...district,
      // Add region info to district for easier searching
      region: region.region,
    }))
  );
};

// Helper function to search districts by name
export const searchDistricts = (data: RegionData[] | undefined, searchTerm: string): (District & { region: string })[] => {
  if (!data || !searchTerm.trim()) return [];
  
  const term = searchTerm.toLowerCase();
  const allDistricts = getAllDistricts(data);
  
  return allDistricts.filter(district => 
    district.district.toLowerCase().includes(term) ||
    district.region.toLowerCase().includes(term)
  );
};

// Helper function to get districts by region
export const getDistrictsByRegion = (data: RegionData[] | undefined, regionName: string): District[] => {
  if (!data) return [];
  
  const region = data.find(r => r.region.toLowerCase() === regionName.toLowerCase());
  return region?.districts || [];
};
