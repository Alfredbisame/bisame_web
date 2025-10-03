export interface Sim {
  sim: string;
}

export interface Ram {
  ram: string;
}

export interface Storage {
  storage: string;
}

export interface Color {
  color: string;
}

export interface Exchange {
  exchange: string;
}

export interface Condition {
  condition: string;
}

export interface Model {
  model: string;
  maincamera: string;
  os: string;
  display: string;
  resolution: string;
  selfie: string;
  battery: string;
  sim: Sim[];
  card: string;
  screenSize: string;
  ram: Ram[];
  storage: Storage[];
  color: Color[];
  exchange: Exchange[];
  condition: Condition[];
}

export interface PhoneBrand {
  brand: string;
  model: Model[];
}

export interface MobilePhonesResponse {
  type: string;
  phonebrand: PhoneBrand[];
}

export interface UsePhonesDataResponse {
  data: MobilePhonesResponse | undefined;
  isLoading: boolean;
  isError: boolean;
} 