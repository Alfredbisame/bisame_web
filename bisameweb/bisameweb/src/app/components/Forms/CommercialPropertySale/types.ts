// CommercialPropertySale API response types
export interface CommercialPropertySaleType {
  type: string;
}

export interface CommercialPropertySaleCondition {
  condition: string;
}

export interface CommercialPropertySaleFurnished {
  furnished: string;
}

export interface CommercialPropertySaleNumber {
  number: string;
}

export interface CommercialPropertySaleApiResponse {
  type: string;
  types: CommercialPropertySaleType[];
  condition: CommercialPropertySaleCondition[];
  furnished: CommercialPropertySaleFurnished[];
  number: CommercialPropertySaleNumber[];
}

// Form data type for CommercialPropertySale form
export interface CommercialPropertySaleFormData {
  title?: string;
  address?: string;
  propertyType?: string;
  condition?: string;
  furnishing?: string;
  parkingSpaces?: string;
  squareMetres?: string;
  secureParking?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 