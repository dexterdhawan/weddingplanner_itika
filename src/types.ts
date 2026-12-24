export type PageRoute =
  | 'home'
  | 'gallery'
  | 'packages'
  | 'book'
  | 'about'
  | 'contact'
  | 'terms'
  | 'privacy'
  | 'auth'
  | 'planner';

export type PlannerSection =
  | 'overview'
  | 'budget'
  | 'guests'
  | 'vendors'
  | 'seating'
  | 'ai'
  | 'bookings'
  | 'admin';

export type ExpenseCategory =
  | 'Tent & Canopy'
  | 'Lighting & Sound'
  | 'Mandap & Stage'
  | 'Catering'
  | 'Photography'
  | 'Floral Decor'
  | 'Attire & Jewellery'
  | 'Music & Band'
  | 'Miscellaneous';

export type ExpenseStatus = 'Planned' | 'Advance Paid' | 'Settled';
export type GuestSide = 'Bride' | 'Groom' | 'Mutual';
export type GuestRsvp = 'Confirmed' | 'Pending' | 'Declined';
export type MealPreference = 'Veg' | 'Non-Veg' | 'Jain';
export type VendorCategory =
  | 'Tent & Light'
  | 'Catering'
  | 'Photography'
  | 'Mehndi Artist'
  | 'DJ & Band'
  | 'Pandit'
  | 'Florist'
  | 'Transport';
export type VendorStatus = 'Shortlisted' | 'Contacted' | 'Booked' | 'Paid';
export type TableShape = 'Round' | 'Rectangle' | 'Stage';
export type EventType =
  | 'Full Wedding'
  | 'Reception'
  | 'Mandap & Pheras'
  | 'Haldi & Mehndi'
  | 'Ring Ceremony';
export type BookingStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
export type InquiryStatus = 'New' | 'Replied' | 'Closed';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  partnerOne: string;
  partnerTwo: string;
  weddingDate: string;
  venueTown: string;
  totalBudgetInr: number;
  expectedGuests: number;
  ceremonyCount: number;
}

export interface ExpenseItem {
  id: string;
  ownerId: string;
  title: string;
  category: ExpenseCategory;
  plannedInr: number;
  actualInr: number;
  status: ExpenseStatus;
  dueDate: string;
  notes: string;
}

export interface GuestRecord {
  id: string;
  ownerId: string;
  name: string;
  side: GuestSide;
  phone: string;
  rsvp: GuestRsvp;
  meal: MealPreference;
  partySize: number;
  tableId: string;
  notes: string;
}

export interface VendorRecord {
  id: string;
  ownerId: string;
  businessName: string;
  category: VendorCategory;
  contactPerson: string;
  phone: string;
  quotedInr: number;
  advanceInr: number;
  status: VendorStatus;
  eventDate: string;
  notes: string;
}

export interface SeatingTable {
  id: string;
  ownerId: string;
  label: string;
  shape: TableShape;
  capacity: number;
  x: number;
  y: number;
}

export interface SavedIdea {
  id: string;
  ownerId: string;
  ideaType: 'Decoration' | 'Budget' | 'Package';
  title: string;
  summary: string;
  estimatedInr: number;
  paletteHex?: string[];
  details: string;
}

export interface BookingRecord {
  id: string;
  referenceCode: string;
  userId: string;
  customerName: string;
  phone: string;
  email: string;
  eventType: EventType;
  eventDate: string;
  venue: string;
  guestCount: number;
  packageId: string;
  packageName: string;
  addOnIds: string[];
  estimatedInr: number;
  status: BookingStatus;
  customerNotes: string;
  adminNotes: string;
  createdAtLabel?: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: InquiryStatus;
  createdAtLabel?: string;
}

export interface WeddingPackage {
  id: string;
  name: string;
  tagline: string;
  idealFor: string;
  guestRange: string;
  baseInr: number;
  perGuestInr: number;
  featured?: boolean;
  includes: string[];
}

export interface BookingAddOn {
  id: string;
  label: string;
  description: string;
  priceInr: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Mandap' | 'Reception' | 'Haldi & Mehndi' | 'Entrance' | 'Dining' | 'Tent Canopy';
  location: string;
  estimateInr: number;
  image?: string;
  imagePosition?: string;
  palette: string[];
  description: string;
  packageId: string;
}

export interface BookingDraftPrefill {
  packageId?: string;
  addOnIds?: string[];
  eventType?: EventType;
  guestCount?: number;
  notes?: string;
}

export interface AiDecorResult {
  themeName: string;
  summary: string;
  palette: { name: string; hex: string; usage: string }[];
  tentArchitecture: string;
  lightingPlan: string;
  floralStrategy: string;
  stageAndMandap: string;
  costBreakdown: { item: string; estimatedInr: number; detail: string }[];
  totalEstimatedInr: number;
  regionalTips: string[];
}

export interface AiBudgetResult {
  overview: string;
  perGuestInr: number;
  contingencyInr: number;
  riskLevel: string;
  allocations: {
    category: ExpenseCategory;
    title: string;
    allocatedInr: number;
    percent: number;
    rationale: string;
  }[];
  savingTips: string[];
}

export interface AiPackageResult {
  recommendedPackageId: string;
  recommendedPackageName: string;
  fitSummary: string;
  recommendedAddOnIds: string[];
  recommendedAddOnReasons: { id: string; label: string; reason: string }[];
  estimatedTotalInr: number;
  alternativePackageId: string;
  alternativeNote: string;
  highlights: string[];
}
