export interface VehiclePartsFormData {
  title: string;
  type: string;
  subtype: string;
  make: string;
  model: string;
  condition: string;
  partNumber?: string;
  compatibility?: string;
  warranty?: string;
  price: string;
  description: string;
  negotiation: string;
  phone: string;
  name: string;
}

export interface VehiclePartsSelectOption {
  key: keyof VehiclePartsFormData;
  label: string;
  required: boolean;
  disabled?: boolean;
  className?: string;
}

export interface VehiclePartsValidationErrors {
  title?: string;
  type?: string;
  subtype?: string;
  make?: string;
  model?: string;
  condition?: string;
  partNumber?: string;
  compatibility?: string;
  warranty?: string;
  price?: string;
  description?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
}
