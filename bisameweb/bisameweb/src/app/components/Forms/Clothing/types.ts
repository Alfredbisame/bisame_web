// Clothing API response types
export interface ClothingBrand {
  brand: string;
}

export interface ClothingType {
  type: string;
}

export interface ClothingColor {
  color: string;
}

export interface ClothingCondition {
  condition: string;
}

export interface ClothingApiResponse {
  type: string;
  brand: ClothingBrand[];
  types: ClothingType[];
  color: ClothingColor[];
  condition: ClothingCondition[];
}

// Form data type for Clothing form
export interface ClothingFormData {
  title?: string;
  brand?: string;
  type?: string;
  color?: string;
  condition?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 