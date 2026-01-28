
import { FarmRecord, User, Vet, AnimalType } from "../types";

const STORAGE_KEYS = {
  RECORDS: 'khamar_records',
  USER: 'khamar_user',
  VETS: 'khamar_vets'
};

const DEFAULT_VETS: Vet[] = [
  { id: '1', name: 'ডাঃ আশরাফুল ইসলাম', area: 'শেরপুর সদর', phone: '01711223344', availableTime: '১০টা - ৫টা', lat: 25.011, lng: 90.015 },
  { id: '2', name: 'ডাঃ ফাতেমা বেগম', area: 'নকলা, শেরপুর', phone: '01811556677', availableTime: '৯টা - ৪টা', lat: 24.98, lng: 90.18 },
  { id: '3', name: 'ডাঃ মোস্তাফিজুর রহমান', area: 'ঝিনাইগাতী', phone: '01911889900', availableTime: '১১টা - ৬টা', lat: 25.18, lng: 90.07 }
];

export const StorageService = {
  getRecords: (): FarmRecord[] => {
    const data = localStorage.getItem(STORAGE_KEYS.RECORDS);
    return data ? JSON.parse(data) : [];
  },
  saveRecord: (record: FarmRecord) => {
    const records = StorageService.getRecords();
    const index = records.findIndex(r => r.id === record.id);
    if (index > -1) {
      records[index] = record;
    } else {
      records.push(record);
    }
    localStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(records));
  },
  deleteRecord: (id: string) => {
    const records = StorageService.getRecords().filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(records));
  },
  getUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  },
  setUser: (user: User) => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },
  getVets: (): Vet[] => {
    return DEFAULT_VETS; // In a real app, fetch from MongoDB
  }
};
