// Types for the truck data API response

export interface TruckModel {
  id: string;
  model: string;
}

export interface TruckMake {
  make: string;
  model: TruckModel[];
}

export interface TruckType {
  type: string;
}

export interface TruckYear {
  year: string;
}

export interface TruckColor {
  color: string;
}

export interface TruckCondition {
  condition: string;
}

export interface TruckExchange {
  exchange: string;
}

export interface TruckTransmission {
  transmission: string;
}

export interface TruckFuel {
  fuel: string;
}

export interface TruckWheelBolt {
  wheelbolt: string;
}

export interface TruckTires {
  tires: string;
}

export interface TrucksApiResponse {
  resourceType: string;
  make: TruckMake[];
  types: TruckType[];
  year: TruckYear[];
  color: TruckColor[];
  condition: TruckCondition[];
  exchange: TruckExchange[];
  transmission: TruckTransmission[];
  fuel: TruckFuel[];
  wheelbolt: TruckWheelBolt[];
  tires: TruckTires[];
} 