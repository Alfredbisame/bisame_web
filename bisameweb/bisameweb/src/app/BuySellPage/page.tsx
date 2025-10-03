'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { useProducts } from './hooks/useProducts';
import BuySellLayout from './components/BuySellLayout';

const Page = () => {
  const searchParams = useSearchParams();
  
  // Get category and subcategory from URL parameters
  const category = searchParams.get('category');
  const subcategory = searchParams.get('subcategory');
  
  // Log parameters for debugging
  useEffect(() => {
    console.log('Category:', category);
    console.log('Subcategory:', subcategory);
  }, [category, subcategory]);
  
  // Use custom hook for data fetching
  const { products, error, isLoading, hasData } = useProducts(category, subcategory);
  
  return (
    <BuySellLayout 
      products={products}
      error={error}
      isLoading={isLoading}
      hasData={hasData || false}
      category={category}
      subcategory={subcategory}
    />
  );
};

export default Page;
