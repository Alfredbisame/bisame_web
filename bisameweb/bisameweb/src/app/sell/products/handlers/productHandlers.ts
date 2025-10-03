import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { Category, UploadedImage } from '@/app/components/PostAd/PostAdFormComponents/usePostAdForm';
import { getCategoryRoute } from '../utils/categoryRoutes';
import { SweetAlert } from '@/app/components/Forms/Cars/Alert/SweetAlert';
import { logger } from '@/app/utils/logger';

/**
 * Product form event handlers
 * Contains all the business logic for handling form events
 */

export interface ProductFormData {
  category: Category;
  location: string;
  images: UploadedImage[];
}

/**
 * Handles form clearing with user confirmation using SweetAlert
 */
export const handleFormClear = async (): Promise<boolean> => {
  logger.info('Form clear requested');
  const confirmed = await SweetAlert.confirmClearForm();
  if (confirmed) {
    logger.info('Form cleared successfully');
    return true;
  }
  logger.debug('Form clear cancelled by user');
  return false;
};

/**
 * Handles category selection
 */
export const handleCategorySelection = (category: Category): void => {
  logger.info('Category selected', { categoryName: category.name, categoryId: category.id });
  // Additional category selection logic can be added here
};

/**
 * Handles location selection
 */
export const handleLocationSelection = (location: string): void => {
  console.log('Selected location:', location);
  // Additional location selection logic can be added here
};

/**
 * Handles back navigation
 */
export const handleBackNavigation = (router: AppRouterInstance): void => {
  console.log('Navigating back');
  router.back();
};

/**
 * Handles form submission and navigation
 */
export const handleFormSubmission = async (
  data: ProductFormData,
  router: AppRouterInstance
): Promise<void> => {
  try {
    if (data.category && data.category.name) {
      const route = getCategoryRoute(data.category.name);
      console.log('Navigating to route:', route);
      router.push(route);
    } else {
      console.warn('No category selected for navigation');
    }
  } catch (error) {
    console.error('Error during form submission:', error);
    // Handle error appropriately (show toast, etc.)
  }
};