'use client';

import { useSearchParams } from 'next/navigation';
import { useServices } from './hooks/useServices';
import ServicesLayout from './components/ServicesLayout';
import { DEFAULT_SERVICE_NAME, DEFAULT_LOCATION, DEFAULT_CATEGORY, DEFAULT_CATEGORY_NAME } from './constants';

const Page = () => {
  const searchParams = useSearchParams();
  
  // Get parameters from URL - using the actual URL parameter names
  const category = searchParams.get('category') || DEFAULT_CATEGORY_NAME;
  const subcategory = searchParams.get('subcategory') || DEFAULT_SERVICE_NAME;
  const child = searchParams.get('child') || '';
  const location = searchParams.get('location') || DEFAULT_LOCATION;
  
  // Use subcategory as the main service name for API calls
  const name = subcategory;
  const cat = child || 'subcategory';
  
  // Use custom hook for data fetching
  const { services, error, isLoading, hasData } = useServices(name, location, cat);
  
  return (
    <ServicesLayout 
      services={services}
      error={error}
      isLoading={isLoading}
      hasData={hasData || false}
      name={name}
      location={location}
      category={category}
      subcategory={subcategory}
      child={child}
    />
  );
};

export default Page;
