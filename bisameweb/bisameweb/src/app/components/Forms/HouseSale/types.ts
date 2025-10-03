// HouseSale API response types
export interface HouseSaleType {
  type: string;
}

export interface HouseSaleCondition {
  condition: string;
}

export interface HouseSaleFurnished {
  furnished: string;
}

export interface HouseSaleNumber {
  number: string;
}

export interface HouseSaleFacility {
  name: string;
  isChecked: boolean;
}

export interface HouseSaleApiResponse {
  type: string;
  types: HouseSaleType[];
  condition: HouseSaleCondition[];
  furnished: HouseSaleFurnished[];
  number: HouseSaleNumber[];
  facili: HouseSaleFacility[];
}

// Form data type for HouseSale form
export interface HouseSaleFormData {
  propertyAddress?: string;
  estateName?: string;
  propertyType?: string;
  condition?: string;
  bedrooms?: string;
  bathrooms?: string;
  toilets?: string;
  furnishing?: string;
  facilities?: string[];
  propertySize?: string;
  parkingSpace?: string;
  agentFee?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 