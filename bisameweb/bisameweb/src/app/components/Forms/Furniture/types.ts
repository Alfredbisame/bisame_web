// Furniture API response types
export interface FurnitureBrand {
  brand: string;
}

export interface FurnitureType {
  type: string;
}

export interface FurnitureMaterial {
  name: string;
  isChecked: boolean;
}

export interface FurnitureRoom {
  name: string;
}

export interface FurnitureColor {
  color: string;
}

export interface FurnitureCondition {
  condition: string;
}

export interface FurnitureUse {
  use: string;
}

export interface FurnitureApiResponse {
  type: string;
  brand: FurnitureBrand[];
  types: FurnitureType[];
  furnture: FurnitureMaterial[];
  furntureroom: FurnitureRoom[];
  color: FurnitureColor[];
  condition: FurnitureCondition[];
  use: FurnitureUse[];
}

// Form data type for Furniture form
export interface FurnitureFormData {
  title?: string;
  brand?: string;
  type?: string;
  material?: string[];
  room?: string;
  color?: string;
  condition?: string;
  placeOfUse?: string;
  warranty?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 