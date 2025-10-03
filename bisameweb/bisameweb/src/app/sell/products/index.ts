/**
 * Products module exports
 * Centralized exports for the products functionality
 */

// Components
export { default as ProductFormContainer } from './components/ProductFormContainer';

// Hooks
export { useProductForm } from './hooks/useProductForm';

// Utilities
export { getCategoryRoute, isValidCategoryRoute } from './utils/categoryRoutes';

// Handlers
export {
  handleFormClear,
  handleCategorySelection,
  handleLocationSelection,
  handleBackNavigation,
  handleFormSubmission,
  type ProductFormData
} from './handlers/productHandlers';