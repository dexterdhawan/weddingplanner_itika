import {
  BookingAddOn,
  ExpenseItem,
  GuestRecord,
  SeatingTable,
  VendorRecord,
  WeddingPackage,
} from '../types';

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(safe);
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
  isValid: boolean;
}

export function calculateCountdown(targetDateIso: string, nowMs: number = Date.now()): CountdownParts {
  if (!targetDateIso) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false, isValid: false };
  }
  const normalized = targetDateIso.includes('T') ? targetDateIso : `${targetDateIso}T10:00:00`;
  const targetMs = new Date(normalized).getTime();
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false, isValid: false };
  }
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true, isValid: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isPast: false, isValid: true };
}

export interface BudgetSummary {
  totalBudget: number;
  totalPlanned: number;
  totalActual: number;
  remainingFromTarget: number;
  remainingFromPlanned: number;
  percentSpent: number;
  isOverBudget: boolean;
  byCategory: { category: string; planned: number; actual: number }[];
}

export function summarizeBudget(targetBudgetInr: number, items: ExpenseItem[]): BudgetSummary {
  const totalBudget = Math.max(0, Number.isFinite(targetBudgetInr) ? targetBudgetInr : 0);
  const map = new Map<string, { planned: number; actual: number }>();
  let totalPlanned = 0;
  let totalActual = 0;

  for (const item of items) {
    const p = Math.max(0, Number(item.plannedInr) || 0);
    const a = Math.max(0, Number(item.actualInr) || 0);
    totalPlanned += p;
    totalActual += a;
    const prev = map.get(item.category) ?? { planned: 0, actual: 0 };
    map.set(item.category, { planned: prev.planned + p, actual: prev.actual + a });
  }

  const percentSpent = totalBudget > 0 ? Math.min(200, Math.round((totalActual / totalBudget) * 100)) : 0;
  return {
    totalBudget,
    totalPlanned,
    totalActual,
    remainingFromTarget: totalBudget - totalActual,
    remainingFromPlanned: totalPlanned - totalActual,
    percentSpent,
    isOverBudget: totalBudget > 0 && totalActual > totalBudget,
    byCategory: Array.from(map.entries()).map(([category, vals]) => ({
      category,
      planned: vals.planned,
      actual: vals.actual,
    })),
  };
}

export interface GuestSummary {
  invitations: number;
  totalHeadcount: number;
  confirmedGuests: number;
  pendingGuests: number;
  declinedGuests: number;
  seatedGuests: number;
  unseatedConfirmed: number;
  meals: { veg: number; nonVeg: number; jain: number };
}

export function summarizeGuests(guests: GuestRecord[]): GuestSummary {
  let totalHeadcount = 0;
  let confirmedGuests = 0;
  let pendingGuests = 0;
  let declinedGuests = 0;
  let seatedGuests = 0;
  let unseatedConfirmed = 0;
  const meals = { veg: 0, nonVeg: 0, jain: 0 };

  for (const g of guests) {
    const party = Math.max(1, Math.round(Number(g.partySize) || 1));
    totalHeadcount += party;
    if (g.rsvp === 'Confirmed') {
      confirmedGuests += party;
      if (g.tableId) {
        seatedGuests += party;
      } else {
        unseatedConfirmed += party;
      }
      if (g.meal === 'Veg') meals.veg += party;
      else if (g.meal === 'Non-Veg') meals.nonVeg += party;
      else meals.jain += party;
    } else if (g.rsvp === 'Pending') {
      pendingGuests += party;
    } else {
      declinedGuests += party;
    }
  }

  return {
    invitations: guests.length,
    totalHeadcount,
    confirmedGuests,
    pendingGuests,
    declinedGuests,
    seatedGuests,
    unseatedConfirmed,
    meals,
  };
}

export function summarizeVendors(vendors: VendorRecord[]) {
  let totalQuoted = 0;
  let totalAdvance = 0;
  let bookedCount = 0;
  for (const v of vendors) {
    totalQuoted += Math.max(0, Number(v.quotedInr) || 0);
    totalAdvance += Math.max(0, Number(v.advanceInr) || 0);
    if (v.status === 'Booked' || v.status === 'Paid') {
      bookedCount += 1;
    }
  }
  return {
    count: vendors.length,
    bookedCount,
    totalQuoted,
    totalAdvance,
    balanceDue: Math.max(0, totalQuoted - totalAdvance),
  };
}

export function getTableOccupancy(tableId: string, guests: GuestRecord[]): number {
  let count = 0;
  for (const g of guests) {
    if (g.tableId === tableId && g.rsvp !== 'Declined') {
      count += Math.max(1, Math.round(Number(g.partySize) || 1));
    }
  }
  return count;
}

export function canAssignGuestToTable(
  guest: GuestRecord,
  table: SeatingTable,
  guests: GuestRecord[],
): { allowed: boolean; reason?: string } {
  if (guest.rsvp === 'Declined') {
    return { allowed: false, reason: 'Declined guests cannot be assigned to a table.' };
  }
  if (guest.tableId === table.id) {
    return { allowed: true };
  }
  const currentSeats = getTableOccupancy(table.id, guests);
  const party = Math.max(1, Math.round(Number(guest.partySize) || 1));
  if (currentSeats + party > table.capacity) {
    return {
      allowed: false,
      reason: `Not enough seats at ${table.label} (${currentSeats}/${table.capacity} occupied; needs ${party}).`,
    };
  }
  return { allowed: true };
}

export interface BookingEstimate {
  baseInr: number;
  guestChargeInr: number;
  addOnsInr: number;
  subtotalInr: number;
  totalInr: number;
  advanceSuggestedInr: number;
}

export function calculateBookingEstimate(
  pkg: WeddingPackage | undefined,
  guestCount: number,
  selectedAddOnIds: string[],
  allAddOns: BookingAddOn[],
): BookingEstimate {
  if (!pkg) {
    return { baseInr: 0, guestChargeInr: 0, addOnsInr: 0, subtotalInr: 0, totalInr: 0, advanceSuggestedInr: 0 };
  }
  const safeGuests = Math.max(20, Math.round(Number(guestCount) || 20));
  const guestChargeInr = safeGuests * pkg.perGuestInr;
  const addOnSet = new Set(selectedAddOnIds);
  const addOnsInr = allAddOns
    .filter((a) => addOnSet.has(a.id))
    .reduce((sum, a) => sum + a.priceInr, 0);
  const subtotalInr = pkg.baseInr + guestChargeInr + addOnsInr;
  const advanceSuggestedInr = Math.round(subtotalInr * 0.25);

  return {
    baseInr: pkg.baseInr,
    guestChargeInr,
    addOnsInr,
    subtotalInr,
    totalInr: subtotalInr,
    advanceSuggestedInr,
  };
}

export function generateReferenceCode(prefix: string = 'SLTH', dateMs: number = Date.now()): string {
  const d = new Date(dateMs);
  const yy = String(d.getFullYear()).slice(-2);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const tail = String(Math.floor(1000 + (dateMs % 9000)));
  return `${prefix}-${yy}${mm}-${tail}`;
}

export function isValidIndianPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  const normalized = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(normalized);
}

export function sanitizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return digits.slice(0, 15);
}

export function isValidEmail(email: string): boolean {
  if (!email.trim()) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function buildCsvContent(headers: string[], rows: (string | number)[][]): string {
  const escapeCell = (val: string | number) => {
    const str = String(val ?? '');
    if (/[",\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  return [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))].join('\n');
}

export function clampCoordinate(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}
