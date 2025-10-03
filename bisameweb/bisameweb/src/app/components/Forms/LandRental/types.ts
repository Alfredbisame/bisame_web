// LandRental API response types
export interface LandRentalType {
  type: string;
}

export interface LandRentalUse {
  use: string;
}

export interface LandRentalApiResponse {
  type: string;
  types: LandRentalType[];
  used: LandRentalUse[];
}

// Form data type for LandRental form
export interface LandRentalFormData {
  title?: string;
  type?: string;
  propertyUse?: string;
  // listingBy?: string;
  // rentalPeriod?: string;
  squareMetres?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
} 