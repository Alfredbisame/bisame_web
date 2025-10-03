// Phone Accessories API Response Types
export interface PhoneAccessorySim {
  sim: string;
}

export interface PhoneAccessoryRam {
  ram: string;
}

export interface PhoneAccessoryStorage {
  storage: string;
}

export interface PhoneAccessoryColor {
  color: string;
}

export interface PhoneAccessoryExchange {
  exchange: string;
}

export interface PhoneAccessoryCondition {
  condition: string;
}

export interface PhoneAccessoryModel {
  model: string;
  maincamera: string;
  os: string;
  display: string;
  resolution: string;
  selfie: string;
  battery: string;
  sim: PhoneAccessorySim[];
  card: string;
  screenSize: string;
  ram: PhoneAccessoryRam[];
  storage: PhoneAccessoryStorage[];
  color: PhoneAccessoryColor[];
  exchange: PhoneAccessoryExchange[];
  condition: PhoneAccessoryCondition[];
}

export interface PhoneAccessoryBrand {
  brand: string;
  model: PhoneAccessoryModel[];
}

export interface PhoneAccessoryType {
  type: string;
}

export interface PhoneAccessoryApiResponse {
  type: string;
  accessoriesbrand: PhoneAccessoryBrand[];
  types: PhoneAccessoryType[];
}

// Form Data Types
export interface PhoneAccessoryFormData {
  title?: string;
  brand?: string;
  model?: string;
  accessoryType?: string;
  condition?: string;
  color?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
}

// Error Types
export interface PhoneAccessoryError {
  message: string;
  status?: number;
}