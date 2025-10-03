export interface TabletSim {
  sim: string;
}

export interface TabletRam {
  ram: string;
}

export interface TabletStorage {
  storage: string;
}

export interface TabletColor {
  color: string;
}

export interface TabletExchange {
  exchange: string;
}

export interface TabletCondition {
  condition: string;
}

export interface TabletModel {
  model: string;
  maincamera: string;
  os: string;
  display: string;
  resolution: string;
  selfie: string;
  battery: string;
  sim: TabletSim[];
  card: string;
  screenSize: string;
  ram: TabletRam[];
  storage: TabletStorage[];
  color: TabletColor[];
  exchange: TabletExchange[];
  condition: TabletCondition[];
}

export interface TabletBrand {
  brand: string;
  model: TabletModel[];
}

export interface TabletApiResponse {
  type: string;
  tabletsbrand: TabletBrand[];
}

// Form data interface for the component
export interface TabletFormData {
  brand?: string;
  model?: string;
  condition?: string;
  storageCapacity?: string;
  screenSize?: string;
  color?: string;
  operatingSystem?: string;
  ram?: string;
  exchangePossible?: string;
  displayType?: string;
  resolution?: string;
  sim?: string;
  cardSlot?: string;
  mainCamera?: string;
  selfieCamera?: string;
  battery?: string;
  description?: string;
  price?: string;
  negotiation?: string;
  phone?: string;
  name?: string;
  [key: string]: string | undefined;
}