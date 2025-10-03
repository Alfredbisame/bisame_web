// Type definitions for Cars Data API

export interface CarModel {
  id: string;
  category: string;
}

export interface CarMake {
  make: string;
  model: CarModel[];
}

export interface YearOption {
  year: string;
}

export interface ColorOption {
  color: string;
}

export interface ConditionOption {
  condition: string;
}

export interface ExchangeOption {
  exchange: string;
}

export interface TransmissionOption {
  transmission: string;
}

export interface FuelOption {
  fuel: string;
}

export interface DrivetrainOption {
  drivetrain: string;
}

export interface CarsDataResponse {
  type: string;
  make: CarMake[];
  year: YearOption[];
  color: ColorOption[];
  condition: ConditionOption[];
  exchange: ExchangeOption[];
  transmission: TransmissionOption[];
  fuel: FuelOption[];
  drivetrain: DrivetrainOption[];
}

export interface CarsDataError {
  error: string;
  code: string;
}

export interface UseCarsDataReturn {
  data: CarsDataResponse | undefined;
  error: CarsDataError | undefined;
  isLoading: boolean;
  isValidating: boolean;
  mutate: () => void;
}
