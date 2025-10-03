export interface TruckFormData {
  title: string;
  type: string;
  make: string;
  model: string;
  year: string;
  color: string;
  transmission: string;
  numberOfTires: string;
  // length: string; // Commented out for now
  capacity: string;
  wheelBoltPattern: string;
  condition: string;
  cylinders: string;
  engineSize: string;
  fuel: string;
  exchangePossible: string;
  description: string;
  price: string;
  negotiation: string;
  phone: string;
  name: string;
}

export interface TruckValidationErrors {
  [key: string]: string;
}

export interface TruckSpecificationField {
  key: keyof TruckFormData;
  label: string;
  required: boolean;
  disabled: boolean;
}
