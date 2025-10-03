// CleaningAccessories API response types
export interface CleaningAccessoriesBrand {
  brand: string;
}

export interface CleaningAccessoriesType {
  type: string;
}

export interface CleaningAccessoriesForm {
  form: string;
}

export interface CleaningAccessoriesApiResponse {
  type: string;
  brand: CleaningAccessoriesBrand[];
  types: CleaningAccessoriesType[];
  form: CleaningAccessoriesForm[];
}

// Form data type for CleaningAccessories form
export interface CleaningAccessoriesFormData {
  title?: string;
  brand?: string;
  type?: string;
  form?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 