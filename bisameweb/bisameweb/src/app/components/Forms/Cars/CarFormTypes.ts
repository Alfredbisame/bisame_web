export interface CarFormData {
  make: string;
  model: string;
  year: string;
  trim: string;
  color: string;
  interiorColor: string;
  condition: string;
  transmission: string;
  keyFeatures: string;
  vin: string;
  registered: string;
  exchangePossible: string;
  body: string;
  fuel: string;
  drivetrain: string;
  seats: string;
  cylinders: string;
  engineSize: string;
  horsePower: string;
  description: string;
  price: string;
  negotiation: string;
  phone: string;
  name: string;
}

export interface CarValidationErrors {
  [key: string]: string;
}

export interface CarSpecificationField {
  key: keyof CarFormData;
  label: string;
  required: boolean;
  disabled: boolean;
}
