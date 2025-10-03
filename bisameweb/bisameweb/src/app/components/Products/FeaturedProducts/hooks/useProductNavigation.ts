import { useRouter } from 'next/navigation';
import { Product } from '../types';

// Route constants for better maintainability
const ROUTES = {
  PRODUCT_DETAILS: '/ProductDetails'
} as const;

// LocalStorage keys for consistency
const STORAGE_KEYS = {
  SELECTED_PRODUCT_ID: 'selectedProductId'
} as const;

export const useProductNavigation = () => {
  const router = useRouter();
  
  const handleProductClick = (product: Product) => {
    try {
      // Check if we're in a browser environment before accessing localStorage
      if (typeof window === 'undefined') {
        console.warn('localStorage is not available in SSR context');
        return;
      }

      // Validate product ID before proceeding
      if (!product._id?.$oid) {
        console.error('Product ID is missing or invalid');
        return;
      }

      // Store the product ID in localStorage with error handling
      try {
        localStorage.setItem(STORAGE_KEYS.SELECTED_PRODUCT_ID, product._id.$oid);
      } catch (localStorageError) {
        console.error('Failed to store product ID in localStorage:', localStorageError);
        // Continue with navigation even if localStorage fails
      }

      // Navigate to product details page with error handling
      try {
        router.push(ROUTES.PRODUCT_DETAILS);
      } catch (navigationError) {
        console.error('Failed to navigate to product details:', navigationError);
        // Fallback: try using window.location as a last resort
        if (typeof window !== 'undefined') {
          window.location.href = ROUTES.PRODUCT_DETAILS;
        }
      }
    } catch (error) {
      console.error('Unexpected error in handleProductClick:', error);
    }
  };
  
  return {
    handleProductClick
  };
}; 