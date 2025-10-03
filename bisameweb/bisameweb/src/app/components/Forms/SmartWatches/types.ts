export interface SmartWatchSim {
  sim: string;
}

export interface SmartWatchRam {
  ram: string;
}

export interface SmartWatchStorage {
  storage: string;
}

export interface SmartWatchColor {
  color: string;
}

export interface SmartWatchExchange {
  exchange: string;
}

export interface SmartWatchCondition {
  condition: string;
}

export interface SmartWatchMaterial {
  material: string;
}

export interface SmartWatchType {
  type: string;
}

export interface SmartWatchModel {
  model: string;
  maincamera: string;
  os: string;
  display: string;
  resolution: string;
  selfie: string;
  battery: string;
  sim: SmartWatchSim[];
  card: string;
  screenSize: string;
  ram: SmartWatchRam[];
  storage: SmartWatchStorage[];
  color: SmartWatchColor[];
  exchange: SmartWatchExchange[];
  condition: SmartWatchCondition[];
}

export interface SmartWatchBrand {
  brand: string;
  model: SmartWatchModel[];
}

export interface SmartWatchApiResponse {
  type: string;
  smartWatchesbrand: SmartWatchBrand[];
  color: SmartWatchColor[];
  material: SmartWatchMaterial[];
  watchTypes?: SmartWatchType[]; // Optional until API provides this data
}

// Form data interface for the component
export interface SmartWatchFormData {
  title?: string;
  brand?: string;
  model?: string;
  type?: string;
  bandColor?: string;
  bandMaterial?: string;
  condition?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
  [key: string]: string | undefined;
}