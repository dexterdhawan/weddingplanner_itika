import React, { useMemo, useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { BookingDraftPrefill, EventType, PageRoute } from '../types';
import { BOOKING_ADDONS, BUSINESS_INFO, WEDDING_PACKAGES } from '../data/catalog';
import {
  calculateBookingEstimate,
  formatINR,
  generateReferenceCode,
  isValidEmail,
  isValidIndianPhone,
  sanitizePhone,
} from '../utils/plannerMath';
import { createBooking } from '../lib/firestoreRepo';

interface SmartBookingViewProps {
  userId: string | null;
  userEmail: string;
  userName: string;
  prefill?: BookingDraftPrefill;
  onNavigate: (route: PageRoute) => void;
  onNotify: (msg: string) => void;
}

const EVENT_TYPES: EventType[] = [
  'Full Wedding',
  'Reception',
  'Mandap & Pheras',
  'Haldi & Mehndi',
  'Ring Ceremony',
];

export const SmartBookingView: React.FC<SmartBookingViewProps> = ({
  userId,
  userEmail,
  userName,
  prefill,
  onNavigate,
  onNotify,
}) => {
  const defaultDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 45);
    return d.toISOString().slice(0, 10);
  }, []);

  const [customerName, setCustomerName] = useState(userName || '');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState(userEmail || '');
  const [eventType, setEventType] = useState<EventType>(prefill?.eventType || 'Full Wedding');
  const [eventDate, setEventDate] = useState(defaultDate);
  const [venue, setVenue] = useState('');
  const [guestCount, setGuestCount] = useState(prefill?.guestCount || 300);
  const [packageId, setPackageId] = useState(prefill?.packageId || 'gold-kangra');
  const [addOnIds, setAddOnIds] = useState<string[]>(prefill?.addOnIds || []);
  const [customerNotes, setCustomerNotes] = useState(prefill?.notes || '');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  const selectedPkg = useMemo(
    () => WEDDING_PACKAGES.find((p) => p.id === packageId) || WEDDING_PACKAGES[1],
    [packageId],
  );

  const estimate = useMemo(
    () => calculateBookingEstimate(selectedPkg, guestCount, addOnIds, BOOKING_ADDONS),
    [selectedPkg, guestCount, addOnIds],
  );

  const toggleAddOn = (id: string) => {
    setAddOnIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (customerName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!isValidIndianPhone(phone)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }
    if (!eventDate) {
      setError('Please choose your event date.');
      return;
    }
    if (venue.trim().length < 3) {
      setError('Please enter the venue village or town (e.g., Palampur, Kangra).');
      return;
    }
    if (guestCount < 20 || guestCount > 5000) {
      setError('Guest count must be between 20 and 5,000.');
      return;
    }

    setSubmitting(true);
    try {
      const refCode = generateReferenceCode('SLTH');
      await createBooking({
        referenceCode: refCode,
        userId: userId || '',
        customerName: customerName.trim(),
        phone: sanitizePhone(phone),
        email: email.trim(),
        eventType,
        eventDate,
        venue: venue.trim(),
        guestCount: Math.round(Number(guestCount)),
        packageId: selectedPkg.id,
        packageName: selectedPkg.name,
        addOnIds,
        estimatedInr: estimate.totalInr,
        customerNotes: customerNotes.trim(),
      });
      setConfirmedRef(refCode);
      setConfirmedTotal(estimate.totalInr);
      onNotify(`Booking request ${refCode} received.`);
    } catch {
      setError('Could not submit your booking right now. Please verify your connection or call +91 70183 45078.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedRef) {
    return (
      <main className="max-w-2xl mx-auto px-6 py-20 text-center">
        <CheckCircle2 className="w-12 h-12 text-[#1F6B48] mx-auto mb-5" />
        <p className="text-xs text-[#665156] mb-2">Booking Request Submitted</p>
        <h1 className="font-display text-4xl font-semibold text-[#5C1022]">Thank you, {customerName}</h1>
        <p className="text-sm text-[#665156] leading-relaxed mt-3">
          Our team in {BUSINESS_INFO.village}, {BUSINESS_INFO.district} will confirm tent availability and reach you on{' '}
          <span className="font-mono text-[#241418]">{phone}</span>.
        </p>

        <div className="mt-8 bg-white border border-[#E5DAC9] p-6 text-left space-y-3 text-sm">
          <div className="flex justify-between gap-4 border-b border-[#E5DAC9] pb-3">
            <span className="text-[#665156]">Reference code</span>
            <span className="font-mono font-medium text-[#5C1022]">{confirmedRef}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#665156]">Package</span>
            <span className="font-medium text-[#241418]">{selectedPkg.name}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#665156]">Event date</span>
            <span className="font-mono tabular-nums text-[#241418]">{eventDate}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#665156]">Estimated total</span>
            <span className="font-mono tabular-nums font-semibold text-[#5C1022]">{formatINR(confirmedTotal)}</span>
          </div>
          <div className="flex justify-between gap-4 pt-2 border-t border-[#E5DAC9]">
            <span className="text-[#665156]">Status</span>
            <span className="text-[#A66A14] font-medium">Pending confirmation</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate(userId ? 'planner' : 'home')}
            className="px-6 py-2.5 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] cursor-pointer"
          >
            {userId ? 'View in Planner' : 'Back to Home'}
          </button>
          <button
            type="button"
            onClick={() => setConfirmedRef(null)}
            className="px-6 py-2.5 border border-[#E5DAC9] text-sm font-medium text-[#241418] hover:bg-[#F2ECE1] cursor-pointer"
          >
            Make Another Booking
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-14">
      <div className="max-w-2xl mb-10">
        <p className="text-xs text-[#665156] mb-2">Smart Booking System</p>
        <h1 className="font-display text-5xl font-semibold text-[#5C1022]">Reserve Your Celebration</h1>
        <p className="text-sm text-[#665156] mt-3 leading-relaxed">
          Select a wedding package, adjust your guest count, and add lighting or floral setups to see an instant INR estimate before sending your request.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white border border-[#E5DAC9] p-6 sm:p-8 space-y-8">
          {/* Contact details */}
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#241418] mb-4">01. Contact Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="bk-name" className="block text-xs font-medium text-[#665156] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="bk-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g., Ananya Sharma"
                  className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm focus:border-[#5C1022] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="bk-phone" className="block text-xs font-medium text-[#665156] mb-1.5">
                  Mobile Number (10 digits) *
                </label>
                <input
                  id="bk-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g., 9816012345"
                  className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm font-mono focus:border-[#5C1022] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="bk-email" className="block text-xs font-medium text-[#665156] mb-1.5">
                  Email Address (optional)
                </label>
                <input
                  id="bk-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm focus:border-[#5C1022] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Event info */}
          <div className="pt-6 border-t border-[#E5DAC9]">
            <h2 className="font-display text-2xl font-semibold text-[#241418] mb-4">02. Event Schedule & Venue</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="bk-type" className="block text-xs font-medium text-[#665156] mb-1.5">
                  Event Type *
                </label>
                <select
                  id="bk-type"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value as EventType)}
                  className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm focus:border-[#5C1022] focus:outline-none"
                >
                  {EVENT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="bk-date" className="block text-xs font-medium text-[#665156] mb-1.5">
                  Event Date *
                </label>
                <input
                  id="bk-date"
                  type="date"
                  required
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm font-mono focus:border-[#5C1022] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="bk-guests" className="block text-xs font-medium text-[#665156] mb-1.5">
                  Expected Guests *
                </label>
                <input
                  id="bk-guests"
                  type="number"
                  min={20}
                  max={5000}
                  required
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm font-mono tabular-nums focus:border-[#5C1022] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="bk-venue" className="block text-xs font-medium text-[#665156] mb-1.5">
                  Venue Address / Village / Town *
                </label>
                <input
                  id="bk-venue"
                  type="text"
                  required
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="e.g., Village Jandpur, Near Main Ground, Kangra HP"
                  className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm focus:border-[#5C1022] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Package selector */}
          <div className="pt-6 border-t border-[#E5DAC9]">
            <h2 className="font-display text-2xl font-semibold text-[#241418] mb-4">03. Choose Tent & Lighting Package</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WEDDING_PACKAGES.map((pkg) => {
                const active = packageId === pkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setPackageId(pkg.id)}
                    className={`p-4 text-left border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#5C1022] bg-[#FAF7F2]'
                        : 'border-[#E5DAC9] bg-white hover:border-[#B88A3B]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-xl font-semibold text-[#241418]">{pkg.name}</span>
                      <span className="font-mono tabular-nums text-xs text-[#5C1022]">{formatINR(pkg.baseInr)}</span>
                    </div>
                    <p className="text-xs text-[#665156] mt-1">
                      {pkg.guestRange} · +{formatINR(pkg.perGuestInr)} / guest
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add-ons */}
          <div className="pt-6 border-t border-[#E5DAC9]">
            <h2 className="font-display text-2xl font-semibold text-[#241418] mb-4">04. Optional Add-Ons</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BOOKING_ADDONS.map((addon) => {
                const checked = addOnIds.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex items-start gap-3 p-3.5 border cursor-pointer transition-colors ${
                      checked ? 'border-[#5C1022] bg-[#FAF7F2]' : 'border-[#E5DAC9] bg-white'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAddOn(addon.id)}
                      className="mt-1 accent-[#5C1022]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-medium text-[#241418]">{addon.label}</span>
                        <span className="font-mono tabular-nums text-xs text-[#5C1022] shrink-0">
                          +{formatINR(addon.priceInr)}
                        </span>
                      </div>
                      <p className="text-xs text-[#665156] mt-0.5">{addon.description}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Notes */}
          <div className="pt-6 border-t border-[#E5DAC9]">
            <label htmlFor="bk-notes" className="block text-xs font-medium text-[#665156] mb-1.5">
              Special Requirements / Theme Notes
            </label>
            <textarea
              id="bk-notes"
              rows={3}
              value={customerNotes}
              onChange={(e) => setCustomerNotes(e.target.value)}
              placeholder="Color preferences, hill access notes, evening timing, extra canopy needs..."
              className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm focus:border-[#5C1022] focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-[#A61C2E] bg-[#A61C2E]/8 border border-[#A61C2E]/30 px-4 py-3">
              {error}
            </p>
          )}
        </div>

        {/* Sticky INR Estimate Summary */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-white border border-[#E5DAC9] p-6">
          <h2 className="font-display text-2xl font-semibold text-[#5C1022] pb-3 border-b border-[#E5DAC9]">
            Live Cost Estimate
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-[#665156]">{selectedPkg.name} base</dt>
              <dd className="font-mono tabular-nums text-[#241418]">{formatINR(estimate.baseInr)}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#665156]">
                Seating & lighting ({Math.max(20, guestCount)} guests)
              </dt>
              <dd className="font-mono tabular-nums text-[#241418]">{formatINR(estimate.guestChargeInr)}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#665156]">Selected add-ons ({addOnIds.length})</dt>
              <dd className="font-mono tabular-nums text-[#241418]">{formatINR(estimate.addOnsInr)}</dd>
            </div>
            <div className="pt-3 border-t border-[#E5DAC9] flex justify-between items-baseline gap-2">
              <dt className="font-semibold text-[#241418]">Estimated Total</dt>
              <dd className="font-mono tabular-nums text-2xl font-medium text-[#5C1022]">
                {formatINR(estimate.totalInr)}
              </dd>
            </div>
            <div className="flex justify-between gap-2 text-xs text-[#665156]">
              <dt>Suggested booking advance (25%)</dt>
              <dd className="font-mono tabular-nums">{formatINR(estimate.advanceSuggestedInr)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {submitting ? 'Submitting Booking...' : 'Submit Smart Booking'}
            {!submitting && <ArrowRight className="w-4 h-4" />}
          </button>

          <p className="text-xs text-[#665156] mt-4 leading-relaxed">
            Final quote is confirmed after a quick site review around {BUSINESS_INFO.serviceArea}. No online payment is charged now.
          </p>
        </aside>
      </form>
    </main>
  );
};
