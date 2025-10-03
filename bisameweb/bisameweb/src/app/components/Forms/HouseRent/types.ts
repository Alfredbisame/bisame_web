// HouseRent API response types
export interface HouseRentType {
  type: string;
}

export interface HouseRentCondition {
  condition: string;
}

export interface HouseRentFurnished {
  furnished: string;
}

export interface HouseRentNumber {
  number: string;
}

export interface HouseRentFacility {
  name: string;
  isChecked: boolean;
}

export interface HouseRentApiResponse {
  type: string;
  types: HouseRentType[];
  condition: HouseRentCondition[];
  furnished: HouseRentFurnished[];
  number: HouseRentNumber[];
  facili: HouseRentFacility[];
}

// Form data type for HouseRent form
export interface HouseRentFormData {
  propertyAddress?: string;
  estateName?: string;
  propertySize?: string;
  propertyType?: string;
  condition?: string;
  furnishing?: string;
  bedrooms?: string;
  bathrooms?: string;
  toilets?: string;
  facilities?: string[];
  rentPrice?: string;
  agencyFee?: string;
  cautionFee?: string;
  description?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 