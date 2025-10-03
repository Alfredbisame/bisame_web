"use client";

import { useState, useEffect } from 'react';
import useSWR from 'swr';
import { Product } from '../ProductDetail';

// Fetcher function for SWR
const fetcher = async (url: string) => {
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  
  const data = await response.json();
  return data;
};

export const useProductData = () => {
  const [productId, setProductId] = useState<string | null>(null);
  const [isFeatured, setIsFeatured] = useState<boolean>(false);
  
  // Fetch all regular products
  const { data: allProducts, error: allProductsError } = useSWR('/api/home', fetcher, {
    revalidateOnFocus: false,
    revalidateIfStale: false,
    dedupingInterval: 3600000, // 1 hour
    refreshInterval: 0, 
    refreshWhenHidden: false,
    refreshWhenOffline: false, 
    shouldRetryOnError: true,
    errorRetryCount: 3
  });
  
  // Fetch all featured products
  const { data: featuredProducts, error: featuredProductsError } = useSWR('/api/featured', fetcher, {
    revalidateOnFocus: false,
    revalidateIfStale: false,
    dedupingInterval: 60000, // 1 minute
  });

  useEffect(() => {
    // Get product ID and source from localStorage when component mounts
    const storedProductId = localStorage.getItem('selectedProductId');
    const storedIsFeatured = localStorage.getItem('isProductFeatured') === 'true';
    
    if (storedProductId) {
      setProductId(storedProductId);
      setIsFeatured(storedIsFeatured);
    }
  }, []);
  
  // Find the specific product from the fetched data based on source
  let product = null;
  if (isFeatured) {
    product = featuredProducts?.find((p: Product) => p._id?.$oid === productId) || null;
  } else {
    product = allProducts?.find((p: Product) => p._id?.$oid === productId) || null;
  }
  
  // If product not found in the primary source, try the other source
  if (!product && isFeatured && allProducts) {
    product = allProducts.find((p: Product) => p._id?.$oid === productId) || null;
    if (product) setIsFeatured(false);
  } else if (!product && !isFeatured && featuredProducts) {
    product = featuredProducts.find((p: Product) => p._id?.$oid === productId) || null;
    if (product) setIsFeatured(true);
  }
  
  const isLoading = (!allProducts && !allProductsError) || (!featuredProducts && !featuredProductsError);
  const hasError = (allProductsError && featuredProductsError) || !product;
  
  return {
    product,
    isLoading,
    hasError,
    allProductsError,
    featuredProductsError,
    isFeatured
  };
};
