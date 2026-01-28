
export enum AnimalType {
  COW = 'গরু',
  GOAT = 'ছাগল',
  BUFFALO = 'মহিষ'
}

export interface FarmRecord {
  id: string;
  animalType: AnimalType;
  tagId: string;
  vaccinationDate: string;
  milkOutput: number;
  lastFeedingTime: string;
  healthStatus: 'সুস্থ' | 'অসুস্থ';
}

export interface Vet {
  id: string;
  name: string;
  area: string;
  phone: string;
  availableTime: string;
  lat: number;
  lng: number;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  role: 'farmer' | 'doctor';
  district: string;
}

export interface AIAdvice {
  causes: string[];
  advice: string[];
  warning: string;
}
