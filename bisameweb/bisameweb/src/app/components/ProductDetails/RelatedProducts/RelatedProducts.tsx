"use client";

import { useState } from 'react';
import { useProductData } from '@/app/components/ProductDetails/hooks/useProductData';
import { useRelatedProducts } from './hooks/useRelatedProducts';
import ProductGrid from './components/ProductGrid';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';
import EmptyState from './components/EmptyState';

const RelatedProducts = () => {
  const [isManualRetrying, setIsManualRetrying] = useState(false);
  const { product: selectedProduct, isLoading: productLoading, hasError: productError } = useProductData();
  
  const { products, isLoading, isRetrying, error, retry, retryCount } = useRelatedProducts(selectedProduct?.subcategory);

  const handleRetry = async () => {
    setIsManualRetrying(true);
    try {
      await retry();
    } finally {
      // Add a small delay to show the retrying state
      setTimeout(() => {
        setIsManualRetrying(false);
      }, 1000);
    }
  };

  // Show loading state while product is loading or related products are loading
  if (productLoading || isLoading) {
    return <LoadingState />;
  }
  
  // Show error state if there's an error with the main product or related products
  if (productError || error) {
    return (
      <ErrorState 
        onRetry={handleRetry} 
        isRetrying={isManualRetrying || isRetrying}
        error={error}
        retryCount={retryCount}
      />
    );
  }
  
  // Show empty state if no products found
  if (!products || !products.length) {
    return <EmptyState />;
  }

  // Show the products grid
  return <ProductGrid products={products} />;
};

export default RelatedProducts;
