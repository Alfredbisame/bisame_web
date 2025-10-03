// LandSale API response types
export interface LandSaleType {
  type: string;
}

export interface LandSaleUse {
  use: string;
}

export interface LandSaleListingBy {
  listingby: string;
}

export interface LandSaleFacility {
  name: string;
  isChecked: boolean;
}

export interface LandSaleApiResponse {
  type: string;
  types: LandSaleType[];
  used: LandSaleUse[];
  listingby: LandSaleListingBy[];
  facilite: LandSaleFacility[];
}

// Form data type for LandSale form
export interface LandSaleFormData {
  title?: string;
  address?: string;
  type?: string;
  squareMetres?: string;
  propertyUse?: string;
  facilities?: string[];
  listingBy?: string;
  outrightPrice?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 