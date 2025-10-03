export const DEFAULT_SERVICE_NAME = 'Engine';
export const DEFAULT_LOCATION = 'Ghana';
export const DEFAULT_CATEGORY = 'subcategory';
export const DEFAULT_CATEGORY_NAME = 'Automotive Skills';

export const SWR_CONFIG = {
  revalidateOnFocus: false,
  revalidateIfStale: false,
  dedupingInterval: 86400000, // 24 hours in milliseconds
  shouldRetryOnError: true,
  errorRetryCount: 3
} as const; 