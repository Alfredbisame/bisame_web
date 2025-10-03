// HairBeauty API response types
export interface HairBeautyBrand {
  brand: string;
}

export interface HairBeautyType {
  type: string;
}

export interface HairBeautyGender {
  gender: string;
}

export interface HairBeautyApiResponse {
  type: string;
  brand: HairBeautyBrand[];
  types: HairBeautyType[];
  gender: HairBeautyGender[];
}

// Form data type for HairBeauty form
export interface HairBeautyFormData {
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