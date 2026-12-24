import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCsvContent,
  calculateBookingEstimate,
  calculateCountdown,
  canAssignGuestToTable,
  formatINR,
  getTableOccupancy,
  isValidIndianPhone,
  summarizeBudget,
  summarizeGuests,
  summarizeVendors,
} from './plannerMath';
import { BOOKING_ADDONS, WEDDING_PACKAGES } from '../data/catalog';
import { ExpenseItem, GuestRecord, SeatingTable, VendorRecord } from '../types';

test('formatINR formats Indian lakh grouping cleanly', () => {
  assert.equal(formatINR(165000), '₹1,65,000');
  assert.equal(formatINR(1250000), '₹12,50,000');
});

test('calculateCountdown handles future, past, and empty dates', () => {
  const now = new Date('2026-12-23T10:00:00').getTime();
  const future = calculateCountdown('2026-12-25', now);
  assert.equal(future.isValid, true);
  assert.equal(future.isPast, false);
  assert.equal(future.days, 2);
  assert.equal(future.hours, 0);

  const past = calculateCountdown('2026-12-01', now);
  assert.equal(past.isPast, true);
  assert.equal(past.days, 0);

  const empty = calculateCountdown('', now);
  assert.equal(empty.isValid, false);
});

test('summarizeBudget rolls up planned, actual, remaining, and overspend state', () => {
  const items: ExpenseItem[] = [
    { id: '1', ownerId: 'u', title: 'Tent', category: 'Tent & Canopy', plannedInr: 200000, actualInr: 180000, status: 'Advance Paid', dueDate: '', notes: '' },
    { id: '2', ownerId: 'u', title: 'Lights', category: 'Lighting & Sound', plannedInr: 100000, actualInr: 150000, status: 'Settled', dueDate: '', notes: '' },
  ];
  const summary = summarizeBudget(300000, items);
  assert.equal(summary.totalPlanned, 300000);
  assert.equal(summary.totalActual, 330000);
  assert.equal(summary.remainingFromTarget, -30000);
  assert.equal(summary.isOverBudget, true);
  assert.equal(summary.byCategory.length, 2);
});

test('summarizeGuests calculates party headcount, meals, and seating counts', () => {
  const guests: GuestRecord[] = [
    { id: 'g1', ownerId: 'u', name: 'Sharma Family', side: 'Bride', phone: '9816000001', rsvp: 'Confirmed', meal: 'Veg', partySize: 4, tableId: 't1', notes: '' },
    { id: 'g2', ownerId: 'u', name: 'Verma Family', side: 'Groom', phone: '9816000002', rsvp: 'Confirmed', meal: 'Jain', partySize: 2, tableId: '', notes: '' },
    { id: 'g3', ownerId: 'u', name: 'Rana Family', side: 'Mutual', phone: '9816000003', rsvp: 'Pending', meal: 'Non-Veg', partySize: 3, tableId: '', notes: '' },
    { id: 'g4', ownerId: 'u', name: 'Katoch Family', side: 'Bride', phone: '9816000004', rsvp: 'Declined', meal: 'Veg', partySize: 2, tableId: '', notes: '' },
  ];
  const s = summarizeGuests(guests);
  assert.equal(s.invitations, 4);
  assert.equal(s.totalHeadcount, 11);
  assert.equal(s.confirmedGuests, 6);
  assert.equal(s.seatedGuests, 4);
  assert.equal(s.unseatedConfirmed, 2);
  assert.equal(s.meals.veg, 4);
  assert.equal(s.meals.jain, 2);
});

test('canAssignGuestToTable enforces capacity limits and declines', () => {
  const table: SeatingTable = { id: 't1', ownerId: 'u', label: 'VIP 1', shape: 'Round', capacity: 6, x: 100, y: 100 };
  const g1: GuestRecord = { id: 'g1', ownerId: 'u', name: 'A', side: 'Bride', phone: '', rsvp: 'Confirmed', meal: 'Veg', partySize: 4, tableId: 't1', notes: '' };
  const g2: GuestRecord = { id: 'g2', ownerId: 'u', name: 'B', side: 'Groom', phone: '', rsvp: 'Confirmed', meal: 'Veg', partySize: 3, tableId: '', notes: '' };
  const g3: GuestRecord = { id: 'g3', ownerId: 'u', name: 'C', side: 'Mutual', phone: '', rsvp: 'Confirmed', meal: 'Veg', partySize: 2, tableId: '', notes: '' };
  const gDeclined: GuestRecord = { id: 'g4', ownerId: 'u', name: 'D', side: 'Bride', phone: '', rsvp: 'Declined', meal: 'Veg', partySize: 1, tableId: '', notes: '' };

  assert.equal(getTableOccupancy('t1', [g1, g2]), 4);
  assert.equal(canAssignGuestToTable(g2, table, [g1, g2]).allowed, false);
  assert.equal(canAssignGuestToTable(g3, table, [g1, g3]).allowed, true);
  assert.equal(canAssignGuestToTable(gDeclined, table, [g1, gDeclined]).allowed, false);
});

test('calculateBookingEstimate sums base, guest rate, and selected add-ons', () => {
  const pkg = WEDDING_PACKAGES.find((p) => p.id === 'gold-kangra');
  const estimate = calculateBookingEstimate(pkg, 300, ['floral-tunnel', 'silent-dg'], BOOKING_ADDONS);
  assert.equal(estimate.baseInr, 165000);
  assert.equal(estimate.guestChargeInr, 300 * 260);
  assert.equal(estimate.addOnsInr, 28000 + 18000);
  assert.equal(estimate.totalInr, 165000 + 78000 + 46000);
  assert.equal(estimate.advanceSuggestedInr, Math.round(estimate.totalInr * 0.25));
});

test('summarizeVendors computes balances and booked counts', () => {
  const vendors: VendorRecord[] = [
    { id: 'v1', ownerId: 'u', businessName: 'Sanam Light Tent House', category: 'Tent & Light', contactPerson: 'Owner', phone: '7018345078', quotedInr: 250000, advanceInr: 75000, status: 'Booked', eventDate: '', notes: '' },
    { id: 'v2', ownerId: 'u', businessName: 'Kangra Dham Caterers', category: 'Catering', contactPerson: 'Chef', phone: '9816000011', quotedInr: 180000, advanceInr: 0, status: 'Shortlisted', eventDate: '', notes: '' },
  ];
  const s = summarizeVendors(vendors);
  assert.equal(s.count, 2);
  assert.equal(s.bookedCount, 1);
  assert.equal(s.balanceDue, 355000);
});

test('validators and CSV exporter behave cleanly', () => {
  assert.equal(isValidIndianPhone('7018345078'), true);
  assert.equal(isValidIndianPhone('+91 70183 45078'), true);
  assert.equal(isValidIndianPhone('12345'), false);

  const csv = buildCsvContent(['Name', 'Notes'], [['Sharma, Family', 'Needs "VIP" seating']]);
  assert.equal(csv, 'Name,Notes\n"Sharma, Family","Needs ""VIP"" seating"');
});
