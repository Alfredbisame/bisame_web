// Jewelry API response types
export interface JewelryBrand {
  brand: string;
}

export interface JewelryType {
  type: string;
}

export interface JewelryGender {
  gender: string;
}

export interface JewelryColor {
  color: string;
}

export interface JewelryMaterial {
  material: string;
}

export interface JewelryCondition {
  condition: string;
}

export interface JewelryExchange {
  exchange: string;
}

export interface JewelryApiResponse {
  type: string;
  brand: JewelryBrand[];
  types: JewelryType[];
  gender: JewelryGender[];
  color: JewelryColor[];
  material: JewelryMaterial[];
  condition: JewelryCondition[];
  exchange: JewelryExchange[];
}

// Form data type for Jewelry form
export interface JewelryFormData {
  title?: string;
  brand?: string;
  type?: string;
  gender?: string;
  color?: string;
  material?: string;
  condition?: string;
  exchange?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 