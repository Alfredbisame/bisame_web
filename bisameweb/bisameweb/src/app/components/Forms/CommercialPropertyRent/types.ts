// CommercialPropertyRent API response types
export interface CommercialPropertyRentType {
  type: string;
}

export interface CommercialPropertyRentCondition {
  condition: string;
}

export interface CommercialPropertyRentFurnished {
  furnished: string;
}

export interface CommercialPropertyRentNumber {
  number: string;
}

export interface CommercialPropertyRentListingBy {
  listingby: string;
}

export interface CommercialPropertyRentApiResponse {
  type: string;
  types: CommercialPropertyRentType[];
  condition: CommercialPropertyRentCondition[];
  furnished: CommercialPropertyRentFurnished[];
  number: CommercialPropertyRentNumber[];
  listingby: CommercialPropertyRentListingBy[];
}

// Form data type for CommercialPropertyRent form
export interface CommercialPropertyRentFormData {
  title?: string;
  address?: string;
  propertyType?: string;
  condition?: string;
  furnishing?: string;
  parkingSpaces?: string;
  squareMetres?: string;
  secureParking?: string;
  minimumRentTime?: string;
  serviceCharge?: string;
  listingBy?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 