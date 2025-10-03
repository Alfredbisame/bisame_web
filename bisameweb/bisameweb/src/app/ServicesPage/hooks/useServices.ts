import useSWR from 'swr';
import { useEffect } from 'react';
import { Service } from '../types';
import { SWR_CONFIG } from '../constants';

// Fetcher function for SWR
const fetcher = async (url: string) => {
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  
  const data = await response.json();
  return Array.isArray(data) ? data.map((item: Service) => ({
    ...item,
    image: Array.isArray(item.image) ? item.image : [],
    price: typeof item.price === 'string' ? item.price : 'N/A',
  })) : [];
};

export const useServices = (name: string, location: string, cat: string) => {
  // Log parameters for debugging
  useEffect(() => {
    console.log('Hook Parameters:', { name, location, cat });
  }, [name, location, cat]);
  
  // Construct the API URL with the new parameter names for better consistency
  const apiUrl = name
    ? `/api/categorypages/services?category=${encodeURIComponent(name)}&location=${encodeURIComponent(location)}&subcategory=${encodeURIComponent(cat)}`
    : null; // If no name, don't fetch
  
  // Use SWR to fetch data
  const { data: services, error, isLoading } = useSWR<Service[]>(
    apiUrl,
    fetcher,
    SWR_CONFIG
  );
  
  return {
    services,
    error,
    isLoading,
    hasData: services && services.length > 0
  };
}; 