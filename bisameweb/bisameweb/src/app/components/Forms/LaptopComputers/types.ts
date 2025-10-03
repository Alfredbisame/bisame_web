// LaptopComputers API response types
export interface LaptopComputerModel {
  model: string;
  maincamera?: string;
  os?: string;
  extras?: Record<string, unknown>; // For truly dynamic fields, with better type safety than 'any'
}

export interface LaptopComputerBrand {
  brand: string;
  model?: LaptopComputerModel[];
}

export interface LaptopComputerSubtype {
  subtype: string;
}

export interface LaptopComputerProcessor {
  processor: string;
}

export interface LaptopComputerCores {
  cores: string;
}

export interface LaptopComputerRam {
  ram: string;
}

export interface LaptopComputerStorageCapacity {
  storage: string;
}

export interface LaptopComputerStorageType {
  storagetype: string;
}

export interface LaptopComputerDisplaySize {
  displaysize: string;
}

export interface LaptopComputerGraphicsCard {
  graphicscard: string;
}

export interface LaptopComputerGraphicsCardMemory {
  memory: string;
}

export interface LaptopComputerOS {
  os: string;
}

export interface LaptopComputerColor {
  color: string;
}

export interface LaptopComputerExchange {
  exchange: string;
}

export interface LaptopComputerCondition {
  condition: string;
}

// Shared interface for computer attributes
export interface LaptopComputerAttributes {
  brand: LaptopComputerBrand[];
  subtype: LaptopComputerSubtype[];
  processor: LaptopComputerProcessor[];
  cores: LaptopComputerCores[];
  ram: LaptopComputerRam[];
  storagecapacity: LaptopComputerStorageCapacity[];
  storagetype: LaptopComputerStorageType[];
  displaysize: LaptopComputerDisplaySize[];
  graphicscard: LaptopComputerGraphicsCard[];
  graphicscardmemory: LaptopComputerGraphicsCardMemory[];
  os: LaptopComputerOS[];
  color: LaptopComputerColor[];
  exchange: LaptopComputerExchange[];
  condition: LaptopComputerCondition[];
}

export interface LaptopComputerType {
  type: string;
  Computer?: LaptopComputerAttributes;
  laptop?: LaptopComputerAttributes;
  server?: LaptopComputerAttributes;
}

export interface LaptopComputersApiResponse {
  type: string;
  types: LaptopComputerType[];
}

// Form data type for LaptopComputers form
export interface LaptopComputersFormData {
  title?: string;
  type?: string;
  subtype?: string;
  brand?: string;
  model?: string;
  processor?: string;
  cores?: string;
  ram?: string;
  storagecapacity?: string;
  storagetype?: string;
  displaysize?: string;
  graphicscard?: string;
  graphicscardmemory?: string;
  os?: string;
  color?: string;
  exchange?: string;
  condition?: string;
} 