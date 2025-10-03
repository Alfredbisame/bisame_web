'use client';

import PostAdForm from '@/app/components/PostAd/PostAdForm';
import { useProductForm } from '../hooks/useProductForm';

/**
 * Container component for the product form
 * Handles the integration between the form and business logic
 */
const ProductFormContainer = () => {
  const {
    onClear,
    onCategorySelect,
    onLocationSelect,
    onBack,
    onSubmit,
  } = useProductForm();
  
  return (
    <div className="product-form-container">
      <PostAdForm
        onClear={onClear}
        onCategorySelect={onCategorySelect}
        onLocationSelect={onLocationSelect}
        onBack={onBack}
        onSubmit={onSubmit}
      />
    </div>
  );
};

export default ProductFormContainer;