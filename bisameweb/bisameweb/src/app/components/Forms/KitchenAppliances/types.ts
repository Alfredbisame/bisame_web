// KitchenAppliances API response types
export interface KitchenAppliancesBrand {
  brand: string;
}

export interface KitchenAppliancesType {
  type: string;
}

export interface KitchenAppliancesCondition {
  condition: string;
}

export interface KitchenAppliancesApiResponse {
  type: string;
  brand: KitchenAppliancesBrand[];
  types: KitchenAppliancesType[];
  condition: KitchenAppliancesCondition[];
}

// Form data type for KitchenAppliances form
export interface KitchenAppliancesFormData {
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