export type MatrimonialCategory = 'never-married' | 'second-marriage';

export type Gender = 'Male' | 'Female';

export type ProfileCreatedFor = 'Self' | 'Son' | 'Daughter' | 'Brother' | 'Sister' | 'Relative';

export type NeverMarriedStatus = 'Never Married';
export type SecondMarriageStatus = 'Divorced' | 'Widow' | 'Widower' | 'Separated';
export type MaritalStatus = NeverMarriedStatus | SecondMarriageStatus;

export type MembershipTier = 'silver' | 'gold' | 'premium';

export type ApprovalStatus = 'pending' | 'approved' | 'rejected' | 'suspended';

export type InterestStatus = 'pending' | 'accepted' | 'declined' | 'withdrawn';

export type PhotoVisibility = 'registered' | 'accepted' | 'shortlisted';
export type ContactVisibility = 'accepted' | 'request_only' | 'hidden';
export type HoroscopeVisibility = 'registered' | 'accepted' | 'hidden';

export type ChildrenStatus = 'No Children' | 'Have Children — Living Together' | 'Have Children — Living Separately';

export interface HoroscopeInfo {
  rashi: string;
  nakshatra: string;
  gothram?: string;
  manglik?: 'Yes' | 'No' | 'Anshik' | 'Not Sure';
  birthTime?: string;
  birthPlace?: string;
}

export interface LifestyleInfo {
  diet: 'Vegetarian' | 'Eggetarian' | 'Non-Vegetarian' | 'Jain' | 'Vegan';
  smoking: 'No' | 'Occasionally' | 'Yes';
  drinking: 'No' | 'Socially' | 'Occasionally';
  hobbies: string[];
  languagesKnown: string[];
}

export interface PartnerAcceptancePreferences {
  acceptDivorced: boolean;
  acceptWidowed: boolean;
  acceptSeparated: boolean;
  acceptWithChildren: 'Yes' | 'Open to Discuss' | 'Prefer No';
  relocationWilling: 'Yes' | 'Open to Discuss' | 'Prefer Same City';
  notes?: string;
}

export interface PartnerPreference {
  minAge: number;
  maxAge: number;
  minHeightCm: number;
  maxHeightCm: number;
  religions: string[];
  communities: string[];
  motherTongues: string[];
  locations: string[];
  educationLevels: string[];
  occupations: string[];
  acceptMaritalStatuses?: MaritalStatus[];
  acceptWithChildren?: 'Yes' | 'Open to Discuss' | 'Prefer No';
  summary: string;
}

export interface PrivacySettings {
  photoVisibility: PhotoVisibility;
  contactVisibility: ContactVisibility;
  horoscopeVisibility: HoroscopeVisibility;
  showIncome: boolean;
  showLastActive: boolean;
  profilePaused: boolean;
}

export interface VerificationFlags {
  mobileVerified: boolean;
  emailVerified: boolean;
  idVerified: boolean;
  educationVerified: boolean;
  employmentVerified: boolean;
  isVerifiedProfile: boolean;
}

export interface MatrimonialProfile {
  id: string;
  profileCode: string;
  category: MatrimonialCategory;
  createdFor: ProfileCreatedFor;
  firstName: string;
  fullName: string;
  gender: Gender;
  dateOfBirth: string;
  age: number;
  heightCm: number;
  heightLabel: string;
  religion: string;
  community: string;
  motherTongue: string;
  maritalStatus: MaritalStatus;
  country: string;
  state: string;
  city: string;
  education: string;
  educationLevel: 'Bachelors' | 'Masters' | 'Doctorate' | 'Medical' | 'Professional';
  occupation: string;
  occupationCategory: string;
  annualIncome: string;
  incomeBand: '10-20L' | '20-35L' | '35-60L' | '60L+' | 'Prefer not to say';
  employer?: string;
  aboutMe: string;
  familyType: 'Nuclear' | 'Joint' | 'Extended';
  familyBackground: string;
  familyValues: 'Traditional' | 'Moderate' | 'Liberal';
  aboutFamily: string;
  fatherOccupation: string;
  motherOccupation: string;
  siblings: string;
  lifestyle: LifestyleInfo;
  horoscope: HoroscopeInfo;
  partnerPreferences: PartnerPreference;
  // Second Marriage specific optional fields
  previousMaritalStatus?: SecondMarriageStatus;
  hasChildren?: boolean;
  childrenCount?: number;
  childrenLivingWith?: 'Living with me' | 'Living with other parent' | 'Shared custody' | 'Independent / Grown up';
  partnerAcceptance?: PartnerAcceptancePreferences;
  photos: string[];
  photoModerationStatus: 'approved' | 'pending' | 'rejected';
  maskedPhone: string;
  maskedEmail: string;
  approvalStatus: ApprovalStatus;
  verification: VerificationFlags;
  privacy: PrivacySettings;
  isFeatured: boolean;
  isDemo: boolean;
  completionPercent: number;
  matchScore: number;
  joinedAt: string;
  lastActive: string;
}

export interface MembershipBenefit {
  label: string;
  included: boolean;
  detail?: string;
}

export interface MembershipPlan {
  id: string;
  category: MatrimonialCategory;
  tier: MembershipTier;
  name: string;
  tagline: string;
  recommended?: boolean;
  validityMonths: number;
  contactViewLimit: number;
  messagingAccess: boolean;
  priorityVisibility: boolean;
  personalisedAssistance: boolean;
  futurePriceINR: number | null; // Null shows "Pricing Coming Soon"
  paymentsEnabled: boolean;
  benefits: MembershipBenefit[];
  isActive: boolean;
}

export interface InterestRecord {
  id: string;
  category: MatrimonialCategory;
  fromProfileId: string;
  toProfileId: string;
  status: InterestStatus;
  note?: string;
  createdAt: string;
  updatedAt: string;
}

export interface MessageItem {
  id: string;
  category: MatrimonialCategory;
  conversationWithId: string;
  senderId: string; // 'me' or profileId
  text: string;
  createdAt: string;
  read: boolean;
}

export interface ContactRequest {
  id: string;
  category: MatrimonialCategory;
  requesterId: string;
  targetProfileId: string;
  status: 'pending' | 'approved' | 'declined';
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  category: MatrimonialCategory;
  type: 'interest' | 'accept' | 'message' | 'match' | 'verification' | 'system';
  title: string;
  body: string;
  timestamp: string;
  read: boolean;
  relatedProfileId?: string;
}

export interface SavedSearch {
  id: string;
  category: MatrimonialCategory;
  name: string;
  filters: SearchFilters;
  createdAt: string;
}

export interface SearchFilters {
  query: string;
  gender: Gender | 'All';
  ageMin: number;
  ageMax: number;
  heightMinCm: number;
  heightMaxCm: number;
  religion: string;
  community: string;
  motherTongue: string;
  country: string;
  state: string;
  city: string;
  education: string;
  occupation: string;
  incomeBand: string;
  verifiedOnly: boolean;
  withPhotosOnly: boolean;
  // Second marriage independent filters
  maritalStatusFilter: SecondMarriageStatus | 'All';
  childrenFilter: 'All' | 'No Children' | 'Has Children';
  acceptWithChildrenOnly: boolean;
  sortBy: 'recommended' | 'recent' | 'age-asc' | 'age-desc';
}

export interface SuccessStory {
  id: string;
  category: MatrimonialCategory;
  coupleNames: string;
  location: string;
  weddingYear: string;
  quote: string;
  story: string;
  image: string;
  isSample: boolean;
  isPublished: boolean;
}

export interface MembershipEnquiry {
  id: string;
  category: MatrimonialCategory;
  planId: string;
  planName: string;
  fullName: string;
  mobile: string;
  email: string;
  notes: string;
  status: 'New' | 'Contacted' | 'Closed';
  createdAt: string;
}

export interface ReportRecord {
  id: string;
  category: MatrimonialCategory;
  profileId: string;
  profileName: string;
  reason: string;
  details: string;
  reportedBy: string;
  status: 'Open' | 'Reviewing' | 'Resolved' | 'Dismissed';
  createdAt: string;
}

export interface BannerItem {
  id: string;
  category: MatrimonialCategory | 'all';
  title: string;
  subtitle: string;
  active: boolean;
}

export interface AdminUserRole {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Section Manager' | 'Verification Officer' | 'Content Moderator';
  scope: 'All Sections' | 'Never Married' | 'Second Marriage';
  active: boolean;
}

export type AppView =
  | 'landing'
  | 'mobile-welcome'
  | 'section-home'
  | 'search'
  | 'profile-detail'
  | 'dashboard'
  | 'interests'
  | 'messages'
  | 'memberships'
  | 'my-profile'
  | 'register'
  | 'admin';

export type DemoUserSession = {
  isLoggedIn: boolean;
  userId: string;
  name: string;
  firstName: string;
  profileCode: string;
  category: MatrimonialCategory;
  gender: Gender;
  avatar: string;
  membershipTier: MembershipTier | 'free';
  completionPercent: number;
  isDemo: boolean;
};

export interface RegistrationFormState {
  category: MatrimonialCategory;
  createdFor: ProfileCreatedFor;
  fullName: string;
  gender: Gender;
  dateOfBirth: string;
  mobile: string;
  email: string;
  otpVerified: boolean;
  religion: string;
  community: string;
  motherTongue: string;
  maritalStatus: MaritalStatus;
  heightCm: number;
  country: string;
  state: string;
  city: string;
  education: string;
  occupation: string;
  annualIncome: string;
  // Second marriage optional fields
  previousMaritalStatus?: SecondMarriageStatus;
  hasChildren?: boolean;
  childrenCount?: number;
  childrenLivingWith?: 'Living with me' | 'Living with other parent' | 'Shared custody' | 'Independent / Grown up';
  partnerAcceptanceNotes?: string;
  acceptWithChildren?: 'Yes' | 'Open to Discuss' | 'Prefer No';
  // Family
  familyType: 'Nuclear' | 'Joint' | 'Extended';
  familyBackground: string;
  familyValues: 'Traditional' | 'Moderate' | 'Liberal';
  aboutFamily: string;
  // Partner preferences
  prefAgeMin: number;
  prefAgeMax: number;
  prefReligion: string;
  prefMotherTongue: string;
  prefLocation: string;
  prefEducation: string;
  prefAbout: string;
  // Photos & privacy
  uploadedPhotoPreviews: string[];
  photoVisibility: PhotoVisibility;
  contactVisibility: ContactVisibility;
  horoscopeVisibility: HoroscopeVisibility;
  consentAccepted: boolean;
}
