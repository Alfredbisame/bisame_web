 // HomeAppliances API response types
export interface HomeAppliancesBrand {
    brand: string;
  }
  
  export interface HomeAppliancesType {
    type: string;
  }
  
  export interface HomeAppliancesCondition {
    condition: string;
  }
  
  export interface HomeAppliancesApiResponse {
    type: string;
    brand: HomeAppliancesBrand[];
    types: HomeAppliancesType[];
    condition: HomeAppliancesCondition[];
  }
  
  // Form data type for HomeAppliances form
  export interface HomeAppliancesFormData {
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
  