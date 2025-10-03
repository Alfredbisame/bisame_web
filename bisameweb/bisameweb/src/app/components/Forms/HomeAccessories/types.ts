// HomeAccessories API response types
export interface HomeAccessoriesBrand {
  brand: string;
}

export interface HomeAccessoriesType {
  type: string;
}

export interface HomeAccessoriesCondition {
  condition: string;
}

export interface HomeAccessoriesApiResponse {
  type: string;
  brand: HomeAccessoriesBrand[];
  types: HomeAccessoriesType[];
  condition: HomeAccessoriesCondition[];
}

// Form data type for HomeAccessories form
export interface HomeAccessoriesFormData {
  title?: string;
  brand?: string;
  type?: string;
  condition?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 