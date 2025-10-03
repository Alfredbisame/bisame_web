import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { Category } from '@/app/components/PostAd/PostAdFormComponents/usePostAdForm';
import {
  handleFormClear,
  handleCategorySelection,
  handleLocationSelection,
  handleBackNavigation,
  handleFormSubmission,
  ProductFormData
} from '../handlers/productHandlers';

/**
 * Custom hook for managing product form logic
 * Encapsulates all form-related state and handlers
 */
export const useProductForm = () => {
  const router = useRouter();

  const onClear = useCallback(async () => {
    return await handleFormClear();
  }, []);

  const onCategorySelect = useCallback((category: Category) => {
    handleCategorySelection(category);
  }, []);

  const onLocationSelect = useCallback((location: string) => {
    handleLocationSelection(location);
  }, []);

  const onBack = useCallback(() => {
    handleBackNavigation(router);
  }, [router]);

  const onSubmit = useCallback(async (data: ProductFormData) => {
    await handleFormSubmission(data, router);
  }, [router]);

  return {
    onClear,
    onCategorySelect,
    onLocationSelect,
    onBack,
    onSubmit,
  };
};