// TvDvdEquipment API response types
export interface TVDVDBrand {
  brand: string;
}

export interface TVDVDType {
  type: string;
  display?: { display: string }[];
  technology?: { technology: string }[];
  resolution?: { resolution: string }[];
  ratio?: { ratio: string }[];
  os?: { os: string }[];
  storagecapacity?: { storage: string }[];
  ram?: { ram: string }[];
}

export interface TVDVDCondition {
  condition: string;
}

export interface TVDVDExchange {
  exchange: string;
}

export interface TVDVDApiResponse {
  type: string;
  brand: TVDVDBrand[];
  types: TVDVDType[];
  condition: TVDVDCondition[];
  exchange: TVDVDExchange[];
}

// Form data type for TVDVD form
export interface TVDVDFormData {
  title?: string;
  type?: string;
  brand?: string;
  model?: string;
  display?: string;
  technology?: string;
  resolution?: string;
  ratio?: string;
  os?: string;
  storagecapacity?: string;
  ram?: string;
  condition?: string;
  exchangePossible?: string;
} 