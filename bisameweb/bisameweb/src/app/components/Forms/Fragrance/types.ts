// Fragrance API response types
export interface FragranceBrand {
  brand: string;
}

export interface FragranceGender {
  gender: string;
}

export interface FragranceFormulation {
  formulation: string;
}

export interface FragranceApiResponse {
  type: string;
  brand: FragranceBrand[];
  gender: FragranceGender[];
  formulation: FragranceFormulation[];
}

// Form data type for Fragrance form
export interface FragranceFormData {
  title?: string;
  brand?: string;
  gender?: string;
  formulation?: string;
  collection?: string;
  perfumeType?: string;
  scent?: string;
  volume?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 