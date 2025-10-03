// Watches API response types
export interface WatchesBrand {
  brand: string;
}

export interface WatchesCondition {
  condition: string;
}

export interface WatchesExchange {
  exchange: string;
}

export interface WatchesGender {
  gender: string;
}

export interface WatchesDisplay {
  display: string;
}

export interface WatchesMaterial {
  material: string;
}

export interface WatchesApiResponse {
  type: string;
  brand: WatchesBrand[];
  condition: WatchesCondition[];
  exchange: WatchesExchange[];
  gender: WatchesGender[];
  display: WatchesDisplay[];
  material: WatchesMaterial[];
}

// Form data type for Watches form
export interface WatchesFormData {
  title?: string;
  brand?: string;
  condition?: string;
  exchange?: string;
  gender?: string;
  display?: string;
  material?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 