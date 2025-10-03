import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { ServiceSelection } from '@/app/components/PostAd/ServiceCategorySelector/useServiceSelector';
import { UploadedImage } from '@/app/components/PostAd/PostServiceFormComponents/usePostAdForm';
import { getCategoryRoute } from '../utils/categoryRoutes';
import { SweetAlert } from '@/app/components/Forms/Cars/Alert/SweetAlert';
import { logger } from '@/app/utils/logger';

/**
 * Service form event handlers
 * Contains all the business logic for handling form events
 */

export interface ServiceFormData {
  service: ServiceSelection;
  location: string;
  images: UploadedImage[];
}

/**
 * Handles form clearing with user confirmation using SweetAlert
 */
export const handleFormClear = async (): Promise<boolean> => {
  logger.info('Service form clear requested');
  const confirmed = await SweetAlert.confirmClearForm();
  if (confirmed) {
    logger.info('Service form cleared successfully');
    return true;
  }
  logger.debug('Service form clear cancelled by user');
  return false;
};

/**
 * Handles service selection
 */
export const handleServiceSelection = (service: ServiceSelection): void => {
  logger.info('Service selected', { 
    category: service.category, 
    subcategory: service.subcategory, 
    childcategory: service.childcategory 
  });
  // Additional service selection logic can be added here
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
  data: ServiceFormData,
  router: AppRouterInstance
): Promise<void> => {
  try {
    if (data.service && data.service.childcategory) {
      // Store service data in localStorage for use in specific service forms
      localStorage.setItem('selectedServiceData', JSON.stringify(data.service));
      
      // Dispatch custom event to notify components about localStorage change
      window.dispatchEvent(new CustomEvent('localStorageChange', {
        detail: { key: 'selectedServiceData', value: data.service }
      }));
      
      const route = getCategoryRoute(data.service.childcategory);
      console.log('Navigating to service route:', route);
      router.push(route);
    } else {
      console.warn('No service selected for navigation');
    }
  } catch (error) {
    console.error('Error during service form submission:', error);
    // Handle error appropriately (show toast, etc.)
  }
}; 