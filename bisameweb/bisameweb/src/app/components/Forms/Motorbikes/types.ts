// Types for the motorbike data API response

export interface MotorbikeModel {
  id: string;
  model: string;
}

export interface MotorbikeMake {
  make: string;
  model: MotorbikeModel[];
}

export interface MotorbikeYear {
  year: string;
}

export interface MotorbikeColor {
  color: string;
}

export interface MotorbikeCondition {
  condition: string;
}

export interface MotorbikeType {
  type: string;
}

export interface MotorbikeNumber {
  number: string;
}

export interface MotorbikeTransmission {
  transmission: string;
}

export interface MotorbikeExchange {
  exchange: string;
}

export interface MotorbikeApiResponse {
  resourceType: string;
  make: MotorbikeMake[];
  year: MotorbikeYear[];
  color: MotorbikeColor[];
  condition: MotorbikeCondition[];
  types: MotorbikeType[];
  number: MotorbikeNumber[];
  transmission: MotorbikeTransmission[];
  exchange: MotorbikeExchange[];
} 