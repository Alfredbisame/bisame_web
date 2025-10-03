import type { LocationData } from './LocationItem';

export interface LocationItem {
  id: string;
  name: string;
  adsCount: number;
  href: string;
}

export interface LocationGroup<T extends LocationData> {
  letter: string;
  locations: T[];
}

export interface District {
  district: string;
  ads: number;
}

export interface Region {
  region: string;
  ads: number;
  districts: District[];
} 