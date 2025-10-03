import useSWR from 'swr';
import axios, { AxiosError } from 'axios';
import { getImageUrl } from '../../ProductDetails/utils/imageUtils';

export interface Subcategory {
  id: string;
  category: string;
  image_link: string;
  web_link?: string;
}

export interface CategoryData {
  category: string;
  total: number;
  sub: Subcategory[];
}

export interface UseCategoryDataReturn {
  data: CategoryData[] | undefined;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

// SWR fetcher function
const fetcher = async (url: string): Promise<CategoryData[]> => {
  try {
    const response = await axios.get<CategoryData[]>(url, {
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Validate response data structure
    if (!Array.isArray(response.data)) {
      throw new Error('Invalid data format: expected array of categories');
    }

    // Basic validation of each category object and process image URLs
    const processedData = response.data.map((category, index) => {
      if (!category.category || typeof category.category !== 'string') {
        throw new Error(`Invalid category name at index ${index}`);
      }
      if (typeof category.total !== 'number') {
        throw new Error(`Invalid total count for category ${category.category}`);
      }
      if (!Array.isArray(category.sub)) {
        throw new Error(`Invalid subcategories array for category ${category.category}`);
      }
      
      // Validate subcategory structure and process image URLs
      const processedSubcategories = category.sub.map((subcategory, subIndex) => {
        if (!subcategory.id || !subcategory.category) {
          throw new Error(`Invalid subcategory at index ${subIndex} in category ${category.category}`);
        }
        if (typeof subcategory.image_link !== 'string') {
          throw new Error(`Invalid image_link for subcategory ${subcategory.category} in category ${category.category}`);
        }

        // Process the image URL using the utility function
        return {
          ...subcategory,
          image_link: getImageUrl(subcategory.image_link, 300, 300) // Use 300x300 for category images
        };
      });

      return {
        ...category,
        sub: processedSubcategories
      };
    });

    return processedData;
  } catch (err) {
    console.error('Error fetching category data:', err);
    
    if (err instanceof AxiosError) {
      if (err.code === 'ECONNABORTED') {
        throw new Error('Request timeout. Please check your internet connection and try again.');
      } else if (err.response?.status === 401) {
        throw new Error('Authentication failed. Please log in again.');
      } else if (err.response?.status === 403) {
        throw new Error('Access denied. You do not have permission to access category data.');
      } else if (err.response?.status === 404) {
        throw new Error('Category service not found. Please contact support.');
      } else if (err.response?.status === 429) {
        throw new Error('Too many requests. Please wait a moment and try again.');
      } else if (err.response && err.response.status >= 500) {
        throw new Error('Server error. Please try again later.');
      } else if (err.response) {
        throw new Error(`Failed to fetch category data: ${err.response.data?.error || err.message}`);
      } else if (err.request) {
        throw new Error('Network error. Please check your internet connection.');
      } else {
        throw new Error('Failed to fetch category data. Please try again.');
      }
    } else if (err instanceof Error) {
      throw err;
    } else {
      throw new Error('An unexpected error occurred while fetching category data.');
    }
  }
};

export const useCategoryData = (): UseCategoryDataReturn => {
  const { data, error, isLoading, mutate } = useSWR<CategoryData[]>(
    '/api/PostForm/Category',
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

// Helper function to get all subcategories across all categories
export const getAllSubcategories = (data: CategoryData[] | undefined): (Subcategory & { parentCategory: string })[] => {
  if (!data) return [];
  
  return data.flatMap(category => 
    category.sub.map(subcategory => ({
      ...subcategory,
      // Add parent category info to subcategory for easier searching
      parentCategory: category.category,
    }))
  );
};

// Helper function to search subcategories by name
export const searchSubcategories = (data: CategoryData[] | undefined, searchTerm: string): (Subcategory & { parentCategory: string })[] => {
  if (!data || !searchTerm.trim()) return [];
  
  const term = searchTerm.toLowerCase();
  const allSubcategories = getAllSubcategories(data);
  
  return allSubcategories.filter(subcategory => 
    subcategory.category.toLowerCase().includes(term) ||
    subcategory.parentCategory.toLowerCase().includes(term)
  );
};

// Helper function to get subcategories by category
export const getSubcategoriesByCategory = (data: CategoryData[] | undefined, categoryName: string): Subcategory[] => {
  if (!data) return [];
  
  const category = data.find(c => c.category.toLowerCase() === categoryName.toLowerCase());
  return category?.sub || [];
};

// Helper function to find a specific subcategory by ID
export const findSubcategoryById = (data: CategoryData[] | undefined, subcategoryId: string): (Subcategory & { parentCategory: string }) | undefined => {
  if (!data) return undefined;
  
  const allSubcategories = getAllSubcategories(data);
  return allSubcategories.find(subcategory => subcategory.id === subcategoryId);
};

// Helper function to get category by subcategory ID
export const getCategoryBySubcategoryId = (data: CategoryData[] | undefined, subcategoryId: string): CategoryData | undefined => {
  if (!data) return undefined;
  
  return data.find(category => 
    category.sub.some(subcategory => subcategory.id === subcategoryId)
  );
};

// Helper function to get processed image URL for a subcategory
export const getSubcategoryImageUrl = (imageLink: string, width = 300, height = 300): string => {
  return getImageUrl(imageLink, width, height);
};
