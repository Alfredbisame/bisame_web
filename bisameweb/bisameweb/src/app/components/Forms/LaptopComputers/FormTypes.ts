export interface FormData {
  type: string;
  brand: string;
  model: string;
  subtype: string;
  condition: string;
  processor: string;
  numberOfCores: string;
  ram: string;
  storageCapacity: string;
  storageType: string;
  displaySize: string;
  graphicsCard: string;
  graphicsCardMemory: string;
  operatingSystem: string;
  color: string;
  exchangePossible: string;
  description: string;
  price: string;
  negotiation: string;
  phone: string;
  name: string;
}

export interface ValidationErrors {
  [key: string]: string;
}

export interface SpecificationField {
  key: keyof FormData;
  label: string;
  required: boolean;
  disabled: boolean;
}
