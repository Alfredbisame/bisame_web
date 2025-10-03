import { FormData, ValidationErrors } from './FormTypes';

export const validateForm = (formData: FormData): ValidationErrors => {
  const errors: ValidationErrors = {};

  // Required fields validation
  const requiredFields: (keyof FormData)[] = [
    'type', 'brand', 'model', 'subtype', 'condition', 
    'processor', 'ram', 'storageCapacity', 'storageType', 
    'displaySize', 'operatingSystem', 'color', 'description', 'price'
  ];

  requiredFields.forEach(field => {
    if (!formData[field].trim()) {
      const fieldName = field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1');
      errors[field] = `${fieldName} is required`;
    }
  });

  // Price validation
  if (formData.price) {
    const priceNum = parseFloat(formData.price.replace(/[^\d.]/g, ''));
    if (isNaN(priceNum) || priceNum <= 0) {
      errors.price = 'Please enter a valid price';
    }
  }

  // Phone validation (optional but if provided should be valid)
  if (formData.phone && !/^\d{10,15}$/.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
    errors.phone = 'Please enter a valid phone number';
  }

  // Description length validation
  if (formData.description.length > 850) {
    errors.description = 'Description must be less than 850 characters';
  }

  // Name validation (optional but if provided should be valid)
  if (formData.name && formData.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters long';
  }

  return errors;
};

export const hasErrors = (errors: ValidationErrors): boolean => {
  return Object.keys(errors).length > 0;
};
