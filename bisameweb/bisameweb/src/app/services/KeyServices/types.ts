export interface KeyServiceResponse {
  main: string;
  sub: string;
  child: string;
  tags: string[];
}

export interface KeyServiceRequestParams {
  main: string;
  sub: string;
  child: string;
}

export interface ServiceSelection {
  category: string;
  subcategory: string;
  childcategory: string;
} 