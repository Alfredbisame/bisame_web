'use client';

import { PostServiceForm } from '@/app/components/PostAd/ServiceCategorySelector/PostServiceForm';
import { useServiceForm } from '../hooks/useServiceForm';

/**
 * Container component for the service form
 * Handles the integration between the form and business logic
 */
const ServiceFormContainer = () => {
  const {
    onClear,
    onServiceSelect,
    onLocationSelect,
    onBack,
    onSubmit,
  } = useServiceForm();
  
  return (
    <div className="service-form-container">
      <PostServiceForm
        onClear={onClear}
        onServiceSelect={onServiceSelect}
        onLocationSelect={onLocationSelect}
        onBack={onBack}
        onSubmit={onSubmit}
      />
    </div>
  );
};

export default ServiceFormContainer; 