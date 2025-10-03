// Shoes API response types
export interface ShoesBrand {
  brand: string;
}

export interface ShoesType {
  type: string;
}

export interface ShoesGender {
  gender: string;
}

export interface ShoesColor {
  color: string;
}

export interface ShoesSize {
  size: string;
}

export interface ShoesMaterial {
  material: string;
}

export interface ShoesCondition {
  condition: string;
}

export interface ShoesExchange {
  exchange: string;
}

export interface ShoesApiResponse {
  type: string;
  brand: ShoesBrand[];
  types: ShoesType[];
  gender: ShoesGender[];
  color: ShoesColor[];
  size: ShoesSize[];
  material: ShoesMaterial[];
  condition: ShoesCondition[];
  exchange: ShoesExchange[];
}

// Form data type for Shoes form
export interface ShoesFormData {
  title?: string;
  brand?: string;
  type?: string;
  gender?: string;
  color?: string;
  size?: string;
  material?: string;
  condition?: string;
  exchange?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 