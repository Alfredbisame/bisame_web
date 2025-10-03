// Bags API response types
export interface BagsBrand {
  brand: string;
}

export interface BagsType {
  type: string;
}

export interface BagsColor {
  color: string;
}

export interface BagsExterior {
  exterior: string;
}

export interface BagsLining {
  lining: string;
}

export interface BagsSize {
  size: string;
}

export interface BagsFeature {
  name: string;
  isChecked: boolean;
}

export interface BagsCondition {
  condition: string;
}

export interface BagsExchange {
  exchange: string;
}

export interface BagsGender {
  gender: string;
}

export interface BagsApiResponse {
  type: string;
  brand: BagsBrand[];
  types: BagsType[];
  color: BagsColor[];
  exterior: BagsExterior[];
  lining: BagsLining[];
  size: BagsSize[];
  feature: BagsFeature[];
  condition: BagsCondition[];
  exchange: BagsExchange[];
  gender: BagsGender[];
}

// Form data type for Bags form
export interface BagsFormData {
  title?: string;
  brand?: string;
  type?: string;
  color?: string;
  exterior?: string;
  lining?: string;
  size?: string;
  features?: string[];
  condition?: string;
  exchange?: string;
  gender?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 