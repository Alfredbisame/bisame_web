import { VehiclePartsFormData, VehiclePartsValidationErrors } from './VehiclePartsFormTypes';

export const validateVehiclePartsForm = (formData: VehiclePartsFormData): VehiclePartsValidationErrors => {
  const errors: VehiclePartsValidationErrors = {};

  // Required fields validation
  const requiredFields: (keyof VehiclePartsFormData)[] = [
    'title', 'type', 'make', 'condition'
  ];
 
requiredFields.forEach(field => {
  if (!(formData[field]?.trim() ?? '')) {
    const fieldName = field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1');
    errors[field] = `${fieldName} is required`;
  }
});
  
  
  // Title validation
  if (formData.title) {
    if (formData.title.length < 5) {
      errors.title = 'Title must be at least 5 characters long';
    }
    if (formData.title.length > 60) {
      errors.title = 'Title must not exceed 60 characters';
    }
  }

  // Part number validation (optional but if provided should be valid)
  if (formData.partNumber && formData.partNumber.trim()) {
    const partNumberRegex = /^[A-Za-z0-9\-_]+$/;
    if (!partNumberRegex.test(formData.partNumber)) {
      errors.partNumber = 'Part number can only contain letters, numbers, hyphens, and underscores';
    }
    if (formData.partNumber.length < 3 || formData.partNumber.length > 20) {
      errors.partNumber = 'Part number must be between 3 and 20 characters';
    }
  }

  // Price validation (optional but if provided should be valid)
  if (formData.price && formData.price.trim()) {
    const priceValue = parseFloat(formData.price.replace(/[^\d.]/g, ''));
    if (isNaN(priceValue) || priceValue <= 0) {
      errors.price = 'Please enter a valid price';
    }
    if (priceValue > 1000000) {
      errors.price = 'Price seems too high. Please verify the amount';
    }
  }

  // Warranty validation (optional but if provided should be valid)
  if (formData.warranty && formData.warranty.trim()) {
    const warrantyRegex = /^\d+\s*(month|months|year|years|day|days)$/i;
    if (!warrantyRegex.test(formData.warranty)) {
      errors.warranty = 'Warranty should be in format like "12 months" or "2 years"';
    }
  }

  // Compatibility validation
  if (formData.compatibility && formData.compatibility.trim()) {
    if (formData.compatibility.length < 3) {
      errors.compatibility = 'Compatibility information must be at least 3 characters';
    }
    if (formData.compatibility.length > 200) {
      errors.compatibility = 'Compatibility information must not exceed 200 characters';
    }
  }

  // Model validation (should be provided if make is selected)
  if (formData.make && formData.make.trim() && !formData.model.trim()) {
    errors.model = 'Model is recommended when make is specified';
  }

  return errors;
};

export const hasVehiclePartsFormErrors = (errors: VehiclePartsValidationErrors): boolean => {
  return Object.keys(errors).length > 0;
};

export const getVehiclePartsFormErrorCount = (errors: VehiclePartsValidationErrors): number => {
  return Object.keys(errors).length;
};

export const getVehiclePartsFieldError = (errors: VehiclePartsValidationErrors, field: keyof VehiclePartsFormData): string | undefined => {
  return errors[field];
};
