// MakeUp API response types
export interface MakeUpBrand {
  brand: string;
}

export interface MakeUpType {
  type: string;
}

export interface MakeUpGender {
  gender: string;
}

export interface MakeUpApiResponse {
  type: string;
  brand: MakeUpBrand[];
  types: MakeUpType[];
  gender: MakeUpGender[];
}

// Form data type for MakeUp form
export interface MakeUpFormData {
  title?: string;
  brand?: string;
  type?: string;
  gender?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 