export type Language = 'en' | 'fr';

export type PathwayType = 'pharmacist' | 'walk_in' | 'virtual_md' | 'self_care' | 'emergency';

export interface HouseholdMember {
  id: string;
  name: string;
  relationship: 'self' | 'spouse' | 'child' | 'parent' | 'other';
  age: number;
}

export interface UserProfile {
  postalCode: string;
  city: string;
  province: string;
  hasFamilyDoctor: boolean;
  language: Language;
  householdMembers: HouseholdMember[];
  onboarded: boolean;
  enterpriseMember?: boolean;
}

export interface TriageResult {
  emergency: boolean;
  recommended_pathway: PathwayType;
  reason: string;
  self_care_tip: string | null;
  confidence: 'low' | 'medium' | 'high';
  timestamp?: string;
}

export interface Clinic {
  id: string;
  name: string;
  type: 'pharmacist' | 'walk_in' | 'virtual_md' | 'er';
  address: string;
  city: string;
  province: string;
  postalCode: string;
  phone: string;
  distanceKm: number;
  waitTimeMins: number;
  status: 'Open now' | 'Closing soon' | 'Queue full' | 'Virtual 24/7';
  pharmacistMinorAilments: boolean;
  lat: number;
  lng: number;
  reportedByCount: number;
  lastReportedTime: string;
  bookingUrl?: string;
  rating?: number;
}

export interface CareHistoryItem {
  id: string;
  timestamp: string;
  patientName: string;
  symptoms: string;
  pathway: PathwayType;
  reason: string;
  selectedClinicName?: string;
  reportedWaitMins?: number;
  status: 'routed' | 'checked_in' | 'completed';
}

export interface WaitReport {
  id: string;
  clinicId: string;
  waitTimeMins: number;
  crowdLevel: 'light' | 'moderate' | 'packed';
  timestamp: string;
  comment?: string;
}
