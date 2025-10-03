// Types for useBusData hook response

export interface BusModel {
  id: string;
  model: string;
}

export interface BusMake {
  make: string;
  model: BusModel[];
}

export interface BusYear {
  year: string;
}

export interface BusColor {
  color: string;
}

export interface BusCondition {
  condition: string;
}

export interface BusExchange {
  exchange: string;
}

export interface BusTransmission {
  transmission: string;
}

export interface BusFuel {
  fuel: string;
}

export interface BusDrivetrain {
  drivetrain: string;
}

export interface BusApiResponse {
  type: string;
  make: BusMake[];
  year: BusYear[];
  color: BusColor[];
  condition: BusCondition[];
  exchange: BusExchange[];
  transmission: BusTransmission[];
  fuel: BusFuel[];
  drivetrain: BusDrivetrain[];
}

export interface UseBusDataResult {
  data: BusApiResponse | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
} 