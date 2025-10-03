import { CarFormData, CarValidationErrors } from './CarFormTypes';

export const validateCarForm = (formData: CarFormData): CarValidationErrors => {
  const errors: CarValidationErrors = {};

  // Required fields validation
  const requiredFields: (keyof CarFormData)[] = [
    'make', 'model', 'year', 'color', 'condition', 'transmission'
  ];

  requiredFields.forEach(field => {
    if (!formData[field].trim()) {
      const fieldName = field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1');
      errors[field] = `${fieldName} is required`;
    }
  });

  // Year validation
  if (formData.year) {
    const currentYear = new Date().getFullYear();
    const year = parseInt(formData.year);
    if (isNaN(year) || year < 1900 || year > currentYear + 1) {
      errors.year = 'Please enter a valid year';
    }
  }

  // VIN validation (optional but if provided should be valid)
  if (formData.vin && formData.vin.length > 0 && formData.vin.length !== 17) {
    errors.vin = 'VIN must be exactly 17 characters';
  }

  // Engine size validation
  if (formData.engineSize && formData.engineSize.trim()) {
    const engineSize = parseFloat(formData.engineSize.replace(/[^\d.]/g, ''));
    if (isNaN(engineSize) || engineSize <= 0) {
      errors.engineSize = 'Please enter a valid engine size';
    }
  }

  // Horse power validation
  if (formData.horsePower && formData.horsePower.trim()) {
    const hp = parseFloat(formData.horsePower.replace(/[^\d.]/g, ''));
    if (isNaN(hp) || hp <= 0) {
      errors.horsePower = 'Please enter a valid horse power';
    }
  }

  // Seats validation
  if (formData.seats && formData.seats.trim()) {
    const seats = parseInt(formData.seats);
    if (isNaN(seats) || seats < 1 || seats > 50) {
      errors.seats = 'Please enter a valid number of seats (1-50)';
    }
  }

  // Cylinders validation
  if (formData.cylinders && formData.cylinders.trim()) {
    const cylinders = parseInt(formData.cylinders);
    if (isNaN(cylinders) || cylinders < 1 || cylinders > 16) {
      errors.cylinders = 'Please enter a valid number of cylinders (1-16)';
    }
  }

  return errors;
};

export const hasCarFormErrors = (errors: CarValidationErrors): boolean => {
  return Object.keys(errors).length > 0;
};
