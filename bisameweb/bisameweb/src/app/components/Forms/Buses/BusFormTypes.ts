export interface BusFormData {
  make: string;
  model: string;
  year: string;
  color: string;
  transmission: string;
  fuel: string;
  drivetrain: string;
  seats: string;
  cylinders: string;
  engineSize: string;
  mileage: string; // required, replaces horsePower
  condition: string;
  exchangePossible: string;
  description: string;
  price: string;
  negotiation: string;
  phone: string;
  name: string;
}

export interface BusValidationErrors {
  [key: string]: string;
}

export interface BusSpecificationField {
  key: keyof BusFormData;
  label: string;
  required: boolean;
  disabled: boolean;
  // Add type for dropdown if needed
  isDropdown?: boolean;
  options?: Array<{ label: string; value: string }>;
}
