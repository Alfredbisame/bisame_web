// PrintersAndScanners API response types
export interface PrinterBrand {
  brand: string;
  model?: PrinterModel[];
}

export interface PrinterModel {
  model: string;
  maincamera?: string;
  os?: string;
  display?: string;
  resolution?: string;
  selfie?: string;
  battery?: string;
  sim?: { sim: string }[];
  card?: string;
  screenSize?: string;
  ram?: { ram: string }[];
  storage?: { storage: string }[];
  color?: { color: string }[];
  exchange?: { exchange: string }[];
  condition?: { condition: string }[];
}

export interface PrinterType {
  type: string;
}

export interface PrinterPaperSize {
  name: string;
  isChecked: boolean;
}

export interface PrinterCondition {
  condition: string;
}

export interface PrinterExchange {
  exchange: string;
}

export interface PrintersAndScannersApiResponse {
  type: string;
  printerbrand: PrinterBrand[];
  types: PrinterType[];
  papersize: PrinterPaperSize[];
  condition: PrinterCondition[];
  exchange: PrinterExchange[];
}

// Form data type for PrintersAndScanners form
export interface PrinterScannerFormData {
  title?: string;
  type?: string;
  brand?: string;
  model?: string;
  condition?: string;
  supportedPaperSize?: string[];
  exchangePossible?: string;
} 