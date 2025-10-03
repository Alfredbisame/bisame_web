import { useEffect, useState, useCallback } from 'react';
import useSWR from 'swr';
import { Review } from '../types';

interface Product {
  _id: {
    $oid: string;
  };
  reviews?: Review[];
}

const fetcher = async (url: string) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  const data = await response.json();
  return data;
};

export function useProductReviews() {
  const [productId, setProductId] = useState<string | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);

  const {
    data: allProducts,
    error,
    isLoading,
    mutate: refetchReviews,
  } = useSWR('/api/home', fetcher);

  useEffect(() => {
    const storedProductId = localStorage.getItem('selectedProductId');
    if (storedProductId) {
      setProductId(storedProductId);
    }
  }, []);

  useEffect(() => {
    if (allProducts && productId) {
      const product = allProducts.find((p: Product) => p._id?.$oid === productId);
      if (product && product.reviews) {
        setReviews(product.reviews);
      }
    }
  }, [allProducts, productId]);

  const handleReviewSubmit = useCallback(async (rating: number, comment: string) => {
    // This is now handled in useReviewForm, but keep for compatibility
  }, []);

  return {
    reviews,
    isLoading,
    error,
    handleReviewSubmit,
    refetchReviews,
  };
} 