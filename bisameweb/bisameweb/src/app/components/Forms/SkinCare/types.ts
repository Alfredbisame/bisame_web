// SkinCare API response types
export interface SkinCareBrand {
  brand: string;
}

export interface SkinCareType {
  type: string;
}

export interface SkinCareGender {
  gender: string;
}

export interface SkinCareApiResponse {
  type: string;
  brand: SkinCareBrand[];
  types: SkinCareType[];
  gender: SkinCareGender[];
}

// Form data type for SkinCare form
export interface SkinCareFormData {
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