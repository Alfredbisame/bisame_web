// WeddingWear API response types
export interface WeddingWearBrand {
  brand: string;
}

export interface WeddingWearType {
  type: string;
}

export interface WeddingWearGender {
  gender: string;
}

export interface WeddingWearColor {
  color: string;
}

export interface WeddingWearCondition {
  condition: string;
}

export interface WeddingWearApiResponse {
  type: string;
  brand: WeddingWearBrand[];
  types: WeddingWearType[];
  gender: WeddingWearGender[];
  color: WeddingWearColor[];
  condition: WeddingWearCondition[];
}

// Form data type for WeddingWear form
export interface WeddingWearFormData {
  title?: string;
  type?: string;
  brand?: string;
  condition?: string;
  gender?: string;
  color?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 