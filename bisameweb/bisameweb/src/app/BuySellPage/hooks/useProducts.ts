import useSWR from 'swr';
import { Product } from '../types';
import { API_CONFIG } from '../constants';

// Fetcher function for SWR
const fetcher = async (url: string): Promise<Product[]> => {
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  
  const data = await response.json();
  return Array.isArray(data) ? data.map((item: Product) => ({
    ...item,
    promoted: Boolean(item.promoted),
    image: Array.isArray(item.image) ? item.image : [],
    price: typeof item.price === 'string' ? item.price : 'N/A',
  })) : [];
};

export const useProducts = (category: string | null, subcategory: string | null) => {
  // Construct the API URL with the category parameter
  const apiUrl = category 
    ? `/api/categorypages/buysell?category=${encodeURIComponent(category)}${subcategory ? `&subcategory=${encodeURIComponent(subcategory)}` : ''}`
    : null; // If no category, don't fetch
  
  // Use SWR to fetch data
  const { data: products, error, isLoading } = useSWR<Product[]>(
    apiUrl,
    fetcher,
    API_CONFIG
  );
  
  const hasData = products && products.length > 0;
  
  return {
    products,
    error,
    isLoading,
    hasData
  };
}; 