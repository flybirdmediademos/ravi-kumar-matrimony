import type { MatrimonialCategory, SearchFilters } from '../types/matrimony';

export const DEFAULT_FILTERS = (category: MatrimonialCategory): SearchFilters => ({
  query: '',
  gender: 'All',
  ageMin: category === 'never-married' ? 21 : 26,
  ageMax: category === 'never-married' ? 40 : 58,
  heightMinCm: 145,
  heightMaxCm: 200,
  religion: 'All',
  community: 'All',
  motherTongue: 'All',
  country: 'All',
  state: 'All',
  city: 'All',
  education: 'All',
  occupation: 'All',
  incomeBand: 'All',
  verifiedOnly: false,
  withPhotosOnly: false,
  maritalStatusFilter: 'All',
  childrenFilter: 'All',
  acceptWithChildrenOnly: false,
  sortBy: 'recommended',
});

export function cmToFeetLabel(cm: number): string {
  const totalInches = Math.round(cm / 2.54);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;
  return `${feet}'${inches}"`;
}

export function calculateAgeFromDob(dob: string): number {
  if (!dob) return 0;
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

export function isLegalMarriageAge(dob: string, gender: 'Male' | 'Female'): boolean {
  const age = calculateAgeFromDob(dob);
  return gender === 'Male' ? age >= 21 : age >= 18;
}

export function formatShortTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}
