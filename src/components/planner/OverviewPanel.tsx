import React, { useEffect, useState } from 'react';
import {
  BookingRecord,
  ExpenseItem,
  GuestRecord,
  PlannerSection,
  UserProfile,
  VendorRecord,
} from '../../types';
import {
  calculateCountdown,
  formatINR,
  summarizeBudget,
  summarizeGuests,
  summarizeVendors,
} from '../../utils/plannerMath';

interface OverviewPanelProps {
  profile: UserProfile;
  expenses: ExpenseItem[];
  guests: GuestRecord[];
  vendors: VendorRecord[];
  bookings: BookingRecord[];
  onUpdateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  onSelectSection: (section: PlannerSection) => void;
  onStartBooking: () => void;
}

export const OverviewPanel: React.FC<OverviewPanelProps> = ({
  profile,
  expenses,
  guests,
  vendors,
  bookings,
  onUpdateProfile,
  onSelectSection,
  onStartBooking,
}) => {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [editing, setEditing] = useState(false);
  const [partnerOne, setPartnerOne] = useState(profile.partnerOne);
  const [partnerTwo, setPartnerTwo] = useState(profile.partnerTwo);
  const [weddingDate, setWeddingDate] = useState(profile.weddingDate);
  const [venueTown, setVenueTown] = useState(profile.venueTown);
  const [totalBudgetInr, setTotalBudgetInr] = useState(profile.totalBudgetInr);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    setPartnerOne(profile.partnerOne);
    setPartnerTwo(profile.partnerTwo);
    setWeddingDate(profile.weddingDate);
    setVenueTown(profile.venueTown);
    setTotalBudgetInr(profile.totalBudgetInr);
  }, [profile]);

  const countdown = calculateCountdown(profile.weddingDate, nowMs);
  const budget = summarizeBudget(profile.totalBudgetInr, expenses);
  const guestSummary = summarizeGuests(guests);
  const vendorSummary = summarizeVendors(vendors);

  const coupleTitle =
    profile.partnerOne && profile.partnerTwo
      ? `${profile.partnerOne} & ${profile.partnerTwo}`
      : profile.displayName || 'Your Wedding';

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onUpdateProfile({
        partnerOne: partnerOne.trim(),
        partnerTwo: partnerTwo.trim(),
        weddingDate,
        venueTown: venueTown.trim(),
        totalBudgetInr: Math.max(0, Number(totalBudgetInr) || 0),
      });
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Countdown Card */}
      <section className="bg-[#5C1022] text-white p-7 sm:p-9">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="text-xs text-[#E9D9B7]">
              Wedding Countdown · {profile.venueTown || 'Kangra Valley, HP'}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold mt-1">{coupleTitle}</h2>
            <p className="text-sm text-[#F2ECE1]/85 mt-2">
              {profile.weddingDate
                ? `Ceremony date: ${profile.weddingDate}`
                : 'Set your ceremony date to begin the live countdown.'}
            </p>
          </div>

          <div className="grid grid-cols-4 gap-3 sm:gap-5 text-center">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Mins', value: countdown.minutes },
              { label: 'Secs', value: countdown.seconds },
            ].map((slot) => (
              <div key={slot.label} className="bg-white/10 border border-white/20 px-3 sm:px-5 py-3">
                <div className="font-mono tabular-nums text-2xl sm:text-3xl font-medium">
                  {countdown.isValid ? String(slot.value).padStart(2, '0') : '--'}
                </div>
                <div className="text-xs text-[#E9D9B7] mt-0.5">{slot.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-white/20 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[#E9D9B7]">
            {!countdown.isValid
              ? 'No ceremony date set yet — choose your own date to start the countdown'
              : countdown.isPast
                ? 'Celebration date reached — congratulations!'
                : 'Live countdown updated every second'}
          </span>
          <button
            type="button"
            onClick={() => setEditing((v) => !v)}
            className="text-xs font-medium text-white border border-white/35 px-4 py-1.5 hover:bg-white/10 cursor-pointer"
          >
            {editing ? 'Cancel' : profile.weddingDate ? 'Edit Wedding Details' : 'Set Wedding Date'}
          </button>
        </div>

        {editing && (
          <form onSubmit={handleSave} className="mt-5 pt-5 border-t border-white/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div>
              <label htmlFor="ov-p1" className="block text-xs text-[#E9D9B7] mb-1">Partner One</label>
              <input
                id="ov-p1"
                type="text"
                value={partnerOne}
                onChange={(e) => setPartnerOne(e.target.value)}
                placeholder="e.g., Itika"
                className="w-full px-3 py-2 text-sm text-[#241418] bg-[#FAF7F2]"
              />
            </div>
            <div>
              <label htmlFor="ov-p2" className="block text-xs text-[#E9D9B7] mb-1">Partner Two</label>
              <input
                id="ov-p2"
                type="text"
                value={partnerTwo}
                onChange={(e) => setPartnerTwo(e.target.value)}
                placeholder="e.g., Aarav"
                className="w-full px-3 py-2 text-sm text-[#241418] bg-[#FAF7F2]"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="ov-date" className="block text-xs text-[#E9D9B7]">Wedding Date</label>
                {weddingDate && (
                  <button
                    type="button"
                    onClick={() => setWeddingDate('')}
                    className="text-[11px] text-[#E9D9B7]/85 underline hover:text-white cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              <input
                id="ov-date"
                type="date"
                value={weddingDate}
                onChange={(e) => setWeddingDate(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono text-[#241418] bg-[#FAF7F2]"
              />
            </div>
            <div>
              <label htmlFor="ov-town" className="block text-xs text-[#E9D9B7] mb-1">Venue / Town</label>
              <input
                id="ov-town"
                type="text"
                value={venueTown}
                onChange={(e) => setVenueTown(e.target.value)}
                className="w-full px-3 py-2 text-sm text-[#241418] bg-[#FAF7F2]"
              />
            </div>
            <div>
              <label htmlFor="ov-budget" className="block text-xs text-[#E9D9B7] mb-1">Total Budget (INR)</label>
              <input
                id="ov-budget"
                type="number"
                min={0}
                value={totalBudgetInr}
                onChange={(e) => setTotalBudgetInr(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm font-mono text-[#241418] bg-[#FAF7F2]"
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-5 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 bg-[#FAF7F2] text-[#5C1022] text-sm font-medium hover:bg-[#E9D9B7] cursor-pointer"
              >
                {saving ? 'Saving...' : 'Save Wedding Details'}
              </button>
            </div>
          </form>
        )}
      </section>

      {/* KPI Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <button
          type="button"
          onClick={() => onSelectSection('budget')}
          className="text-left bg-white border border-[#E5DAC9] p-5 hover:border-[#B88A3B] transition-colors cursor-pointer"
        >
          <p className="text-xs text-[#665156]">Budget Spent</p>
          <p className="font-mono tabular-nums text-2xl font-medium text-[#5C1022] mt-1">
            {formatINR(budget.totalActual)}
          </p>
          <p className={`text-xs mt-2 tabular-nums ${budget.isOverBudget ? 'text-[#A61C2E]' : 'text-[#665156]'}`}>
            of {formatINR(budget.totalBudget)} target ({budget.percentSpent}%)
          </p>
        </button>

        <button
          type="button"
          onClick={() => onSelectSection('guests')}
          className="text-left bg-white border border-[#E5DAC9] p-5 hover:border-[#B88A3B] transition-colors cursor-pointer"
        >
          <p className="text-xs text-[#665156]">Confirmed Guests</p>
          <p className="font-mono tabular-nums text-2xl font-medium text-[#5C1022] mt-1">
            {guestSummary.confirmedGuests}
          </p>
          <p className="text-xs text-[#665156] mt-2 tabular-nums">
            {guestSummary.totalHeadcount} total invited · {guestSummary.unseatedConfirmed} unseated
          </p>
        </button>

        <button
          type="button"
          onClick={() => onSelectSection('vendors')}
          className="text-left bg-white border border-[#E5DAC9] p-5 hover:border-[#B88A3B] transition-colors cursor-pointer"
        >
          <p className="text-xs text-[#665156]">Vendor Balance Due</p>
          <p className="font-mono tabular-nums text-2xl font-medium text-[#5C1022] mt-1">
            {formatINR(vendorSummary.balanceDue)}
          </p>
          <p className="text-xs text-[#665156] mt-2 tabular-nums">
            {vendorSummary.bookedCount} booked of {vendorSummary.count} tracked
          </p>
        </button>

        <button
          type="button"
          onClick={() => onSelectSection('bookings')}
          className="text-left bg-white border border-[#E5DAC9] p-5 hover:border-[#B88A3B] transition-colors cursor-pointer"
        >
          <p className="text-xs text-[#665156]">Tent House Bookings</p>
          <p className="font-mono tabular-nums text-2xl font-medium text-[#5C1022] mt-1">
            {bookings.length}
          </p>
          <p className="text-xs text-[#665156] mt-2">
            {bookings.filter((b) => b.status === 'Confirmed').length} confirmed ·{' '}
            {bookings.filter((b) => b.status === 'Pending').length} pending
          </p>
        </button>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E5DAC9] p-6">
          <h3 className="font-display text-2xl font-semibold text-[#241418] mb-2">
            AI Wedding Planning Studio
          </h3>
          <p className="text-sm text-[#665156] leading-relaxed mb-5">
            Generate custom Kangra wedding decor concepts, predict realistic INR category budgets, or match the best Sanam Light Tent House package for your guest count.
          </p>
          <button
            type="button"
            onClick={() => onSelectSection('ai')}
            className="px-5 py-2.5 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] cursor-pointer"
          >
            Open AI Studio
          </button>
        </div>

        <div className="bg-white border border-[#E5DAC9] p-6">
          <h3 className="font-display text-2xl font-semibold text-[#241418] mb-2">
            Reserve Sanam Light Tent House
          </h3>
          <p className="text-sm text-[#665156] leading-relaxed mb-5">
            Need a waterproof marquee, royal mandap, or full-lawn fairy lighting? Build an instant INR quote and submit your booking request directly to our Jandpur team.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onStartBooking}
              className="px-5 py-2.5 border border-[#5C1022] text-[#5C1022] text-sm font-medium hover:bg-[#FAF7F2] cursor-pointer"
            >
              Create Smart Booking
            </button>
            <button
              type="button"
              onClick={() => onSelectSection('seating')}
              className="px-5 py-2.5 border border-[#E5DAC9] text-[#241418] text-sm font-medium hover:bg-[#F2ECE1] cursor-pointer"
            >
              Open Seating Chart
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
