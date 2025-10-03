// Types for the vehicle parts API response

export interface VehiclePartModel {
  id?: string;
  model: string;
}

export interface VehiclePartMake {
  make: string;
  model: VehiclePartModel[];
}

export interface VehiclePartSubtype {
  subtype: string;
}

export interface VehiclePartType {
  type: string;
  subtype: VehiclePartSubtype[];
}

export interface VehiclePartCondition {
  condition: string;
}

export interface VehiclePartsApiResponse {
  resourceType: string;
  make: VehiclePartMake[];
  types: VehiclePartType[];
  condition: VehiclePartCondition[];
}
