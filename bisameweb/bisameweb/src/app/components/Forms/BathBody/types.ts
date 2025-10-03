// BathBody API response types
export interface BathBodyBrand {
  brand: string;
}

export interface BathBodyType {
  type: string;
}

export interface BathBodyApiResponse {
  type: string;
  brand: BathBodyBrand[];
  types: BathBodyType[];
}

// Form data type for BathBody form
export interface BathBodyFormData {
  title?: string;
  type?: string;
  brand?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 