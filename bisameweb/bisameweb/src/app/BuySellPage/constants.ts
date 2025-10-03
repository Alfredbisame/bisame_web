// Default values for BuySellPage
export const DEFAULT_CATEGORY = 'all';
export const DEFAULT_SUBCATEGORY = 'all';
export const DEFAULT_LOCATION = 'all';

// API configuration
export const API_CONFIG = {
  revalidateOnFocus: false,
  revalidateIfStale: false,
  dedupingInterval: 3600000, // 1 hour
  refreshInterval: 0,
  refreshWhenHidden: false,
  refreshWhenOffline: false,
  shouldRetryOnError: true,
  errorRetryCount: 3
}; 