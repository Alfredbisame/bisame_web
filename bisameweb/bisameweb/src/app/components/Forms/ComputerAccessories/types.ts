// ComputerAccessories API response types
export interface ComputerAccBrand {
  brand: string;
  model?: ComputerAccModel[];
}

export interface ComputerAccModel {
  model: string;
  maincamera?: string;
  os?: string;
  display?: string;
  resolution?: string;
  selfie?: string;
  battery?: string;
  sim?: { sim: string }[];
  card?: string;
  screenSize?: string;
  ram?: { ram: string }[];
  storage?: { storage: string }[];
  color?: { color: string }[];
  exchange?: { exchange: string }[];
  condition?: { condition: string }[];
}

export interface ComputerAccType {
  type?: string;
  model?: string;
}

export interface ComputerAccCondition {
  condition: string;
}

export interface ComputerAccessoriesApiResponse {
  type: string;
  computeraccbrand: ComputerAccBrand[];
  types: ComputerAccType[];
  condition: ComputerAccCondition[];
}

// Form data type for ComputerAccessories form
export interface ComputerAccessoryFormData {
  title?: string;
  brand?: string;
  type?: string;
  model?: string;
  condition?: string;
} 