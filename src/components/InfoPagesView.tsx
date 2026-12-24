import React, { useState } from 'react';
import { Phone, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/catalog';
import { PageRoute } from '../types';
import { isValidEmail, isValidIndianPhone, sanitizePhone } from '../utils/plannerMath';
import { createInquiry } from '../lib/firestoreRepo';

export const AboutView: React.FC<{ onNavigate: (route: PageRoute) => void }> = ({ onNavigate }) => (
  <main className="max-w-5xl mx-auto px-6 py-14 space-y-12">
    <header>
      <p className="text-xs text-[#665156] mb-2">About Us · Established in Kangra Valley</p>
      <h1 className="font-display text-5xl font-semibold text-[#5C1022]">{BUSINESS_INFO.name}</h1>
      <p className="text-base text-[#665156] leading-relaxed mt-4 max-w-3xl">
        Based in {BUSINESS_INFO.fullAddress}, Sanam Light Tent House brings together dependable weather-proof tent engineering, warm architectural lighting, and refined North Indian floral design for weddings, receptions, and family ceremonies across Himachal Pradesh.
      </p>
    </header>

    <div className="relative aspect-[21/9] sm:aspect-[24/9] border border-[#E5DAC9] overflow-hidden bg-[#161729] shadow-sm">
      <img
        src="/src/assets/images/real_entrance_himachal.jpg"
        alt="Sanam Light Tent House - Himachal Wedding Entrance Arch"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
      <span className="absolute bottom-3 left-4 px-3 py-1 text-xs font-medium bg-black/70 text-[#E9D9B7] backdrop-blur-sm border border-[#B88A3B]/40">
        Himachal Village Wedding Gate & Canopy · Ground Installation
      </span>
    </div>

    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 border-y border-[#E5DAC9] py-10">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#241418] mb-2">Valley Craftsmanship</h2>
        <p className="text-sm text-[#665156] leading-relaxed">
          From narrow terraced village courtyards to wide Palampur tea-garden lawns, our crew builds level platforms, waterproof canopies, and safe power distribution designed for hill weather.
        </p>
      </div>
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#241418] mb-2">Honest INR Pricing</h2>
        <p className="text-sm text-[#665156] leading-relaxed">
          Families receive transparent base and per-guest rates upfront through our Smart Booking estimator with optional add-ons—zero hidden charges on event night.
        </p>
      </div>
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#241418] mb-2">Modern Digital Planning</h2>
        <p className="text-sm text-[#665156] leading-relaxed">
          Every couple can coordinate budgets, guest RSVPs, vendor balances, seating charts, and AI-assisted decor themes inside one private online workspace.
        </p>
      </div>
    </section>

    <section className="bg-white border border-[#E5DAC9] p-8">
      <p className="text-xs text-[#665156] mb-2">Academic Project Attribution</p>
      <h2 className="font-display text-3xl font-semibold text-[#5C1022]">College Project Details</h2>
      <p className="text-sm text-[#665156] leading-relaxed mt-3 max-w-2xl">
        This wedding planning, AI recommendation, and smart booking platform was designed and developed as an academic software engineering project.
      </p>
      <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm border-t border-[#E5DAC9] pt-6">
        <div>
          <dt className="text-xs text-[#665156]">Student Name</dt>
          <dd className="font-medium text-[#241418] mt-1">{BUSINESS_INFO.studentCredit.name}</dd>
        </div>
        <div>
          <dt className="text-xs text-[#665156]">Program</dt>
          <dd className="font-medium text-[#241418] mt-1">{BUSINESS_INFO.studentCredit.program}</dd>
        </div>
        <div>
          <dt className="text-xs text-[#665156]">Roll Number</dt>
          <dd className="font-mono tabular-nums font-medium text-[#5C1022] mt-1">
            {BUSINESS_INFO.studentCredit.rollNo}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-[#665156]">University</dt>
          <dd className="font-medium text-[#241418] mt-1">{BUSINESS_INFO.studentCredit.university}</dd>
        </div>
      </dl>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onNavigate('book')}
          className="px-5 py-2.5 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] cursor-pointer"
        >
          Book an Event
        </button>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="px-5 py-2.5 border border-[#E5DAC9] text-[#241418] text-sm font-medium hover:bg-[#F2ECE1] cursor-pointer"
        >
          Contact Us
        </button>
      </div>
    </section>
  </main>
);

export const ContactView: React.FC<{ onNotify: (msg: string) => void }> = ({ onNotify }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!isValidIndianPhone(phone)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (subject.trim().length < 2 || message.trim().length < 5) {
      setError('Please enter a brief subject and message.');
      return;
    }

    setSubmitting(true);
    try {
      await createInquiry({
        name: name.trim(),
        phone: sanitizePhone(phone),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });
      setSubmitted(true);
      setName('');
      setPhone('');
      setEmail('');
      setSubject('');
      setMessage('');
      onNotify('Inquiry sent to Sanam Light Tent House.');
    } catch {
      setError('Unable to send message right now. Please call us on +91 70183 45078.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-14">
      <div className="max-w-2xl mb-10">
        <p className="text-xs text-[#665156] mb-2">Reach Our Team</p>
        <h1 className="font-display text-5xl font-semibold text-[#5C1022]">Contact Us</h1>
        <p className="text-sm text-[#665156] mt-3 leading-relaxed">
          Have a wedding date in mind, need a site inspection around Kangra or Palampur, or want custom lighting quotes? Send us a message or call directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6 bg-[#F2ECE1]/70 border border-[#E5DAC9] p-8">
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-[#5C1022] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold text-[#241418]">Direct Phone</h2>
              <a
                href={`tel:+91${BUSINESS_INFO.phone}`}
                className="font-mono tabular-nums text-base text-[#5C1022] hover:underline"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <p className="text-xs text-[#665156] mt-0.5">Available for bookings & site visits</p>
            </div>
          </div>

          <div className="flex items-start gap-3 pt-5 border-t border-[#E5DAC9]">
            <MapPin className="w-5 h-5 text-[#5C1022] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold text-[#241418]">Service Office</h2>
              <p className="text-sm text-[#241418] mt-0.5">{BUSINESS_INFO.fullAddress}</p>
              <p className="text-xs text-[#665156] mt-1">Serving {BUSINESS_INFO.serviceArea}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 pt-5 border-t border-[#E5DAC9]">
            <Clock className="w-5 h-5 text-[#5C1022] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold text-[#241418]">Working Hours</h2>
              <p className="text-sm text-[#241418] mt-0.5">{BUSINESS_INFO.hours}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E5DAC9] p-8">
          {submitted ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="w-10 h-10 text-[#1F6B48] mx-auto mb-4" />
              <h2 className="font-display text-3xl font-semibold text-[#5C1022]">Message Received</h2>
              <p className="text-sm text-[#665156] mt-2">
                Thank you for contacting Sanam Light Tent House. We will reply shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 px-5 py-2.5 border border-[#E5DAC9] text-sm font-medium text-[#241418] hover:bg-[#F2ECE1] cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#241418] mb-2">Send an Inquiry</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cnt-name" className="block text-xs font-medium text-[#665156] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="cnt-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm focus:border-[#5C1022] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="cnt-phone" className="block text-xs font-medium text-[#665156] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="cnt-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm font-mono focus:border-[#5C1022] focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cnt-email" className="block text-xs font-medium text-[#665156] mb-1.5">
                    Email (optional)
                  </label>
                  <input
                    id="cnt-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm focus:border-[#5C1022] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="cnt-subject" className="block text-xs font-medium text-[#665156] mb-1.5">
                    Subject *
                  </label>
                  <input
                    id="cnt-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g., Mandap quote for November"
                    className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm focus:border-[#5C1022] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="cnt-message" className="block text-xs font-medium text-[#665156] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="cnt-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your ceremony dates, venue location, and expected guests..."
                  className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm focus:border-[#5C1022] focus:outline-none"
                />
              </div>
              {error && (
                <p role="alert" className="text-sm text-[#A61C2E] bg-[#A61C2E]/8 border border-[#A61C2E]/30 px-4 py-2.5">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
};

export const TermsView: React.FC = () => (
  <main className="max-w-3xl mx-auto px-6 py-14 space-y-8">
    <header className="border-b border-[#E5DAC9] pb-6">
      <p className="text-xs text-[#665156] mb-2">Legal · Effective 2026</p>
      <h1 className="font-display text-5xl font-semibold text-[#5C1022]">Terms & Conditions</h1>
    </header>

    <section className="space-y-3 text-sm text-[#241418] leading-relaxed">
      <h2 className="font-display text-2xl font-semibold text-[#5C1022]">1. Booking Confirmation & Advance</h2>
      <p className="text-[#665156]">
        Online booking requests submitted through Sanam Light Tent House generate a provisional reference code and an estimated INR quote. Dates are formally reserved upon site inspection and payment of a 25% booking advance directly with our office in Jandpur, Kangra, HP.
      </p>
    </section>

    <section className="space-y-3 text-sm text-[#241418] leading-relaxed">
      <h2 className="font-display text-2xl font-semibold text-[#5C1022]">2. Estimates & AI Recommendations</h2>
      <p className="text-[#665156]">
        Prices displayed in the Smart Booking estimator and AI Studio (decoration concepts, budget predictions, and package suggestions) are planning estimates in Indian Rupees (INR). Final invoices reflect actual venue terrain, fresh flower market rates, travel distance beyond Kangra Valley, and confirmed add-ons.
      </p>
    </section>

    <section className="space-y-3 text-sm text-[#241418] leading-relaxed">
      <h2 className="font-display text-2xl font-semibold text-[#5C1022]">3. Cancellation & Rescheduling</h2>
      <p className="text-[#665156]">
        Rescheduling requests made at least 21 days prior to the event are accommodated subject to availability. Cancellations within 15 days of the celebration may incur deductions for pre-ordered fresh florals and reserved labor.
      </p>
    </section>

    <section className="space-y-3 text-sm text-[#241418] leading-relaxed">
      <h2 className="font-display text-2xl font-semibold text-[#5C1022]">4. Site Access, Weather & Equipment Care</h2>
      <p className="text-[#665156]">
        Customers are responsible for ensuring safe ground access for loading vehicles and obtaining necessary local venue permissions. All tent structures, chandeliers, linens, brass items, and audio equipment remain the property of Sanam Light Tent House and must be returned undamaged after the event.
      </p>
    </section>

    <section className="space-y-3 text-sm text-[#241418] leading-relaxed">
      <h2 className="font-display text-2xl font-semibold text-[#5C1022]">5. Contact</h2>
      <p className="text-[#665156]">
        For questions about these terms, reach us at {BUSINESS_INFO.fullAddress} or call {BUSINESS_INFO.phoneDisplay}.
      </p>
    </section>
  </main>
);

export const PrivacyView: React.FC = () => (
  <main className="max-w-3xl mx-auto px-6 py-14 space-y-8">
    <header className="border-b border-[#E5DAC9] pb-6">
      <p className="text-xs text-[#665156] mb-2">Legal · Effective 2026</p>
      <h1 className="font-display text-5xl font-semibold text-[#5C1022]">Privacy Policy</h1>
    </header>

    <section className="space-y-3 text-sm text-[#241418] leading-relaxed">
      <h2 className="font-display text-2xl font-semibold text-[#5C1022]">1. Information We Collect</h2>
      <p className="text-[#665156]">
        When you create an account, submit a booking, or use the contact form, we store your name, email address, phone number, event date, venue, and the wedding planning details you choose to enter (budget lines, guest RSVPs, vendor contacts, seating tables, and saved AI ideas).
      </p>
    </section>

    <section className="space-y-3 text-sm text-[#241418] leading-relaxed">
      <h2 className="font-display text-2xl font-semibold text-[#5C1022]">2. How Data Is Protected</h2>
      <p className="text-[#665156]">
        Your wedding planning records are stored in Google Firebase Firestore with owner-only security rules so no other customer can view your guest list, budget, vendors, or floor plan. Only authorized Sanam Light Tent House administrators can review booking requests and contact inquiries.
      </p>
    </section>

    <section className="space-y-3 text-sm text-[#241418] leading-relaxed">
      <h2 className="font-display text-2xl font-semibold text-[#5C1022]">3. AI Studio Requests</h2>
      <p className="text-[#665156]">
        Prompts you submit to the AI Decoration, Budget Prediction, or Package Advisor tools are processed securely on our server without retaining end-user prompts on the AI provider side. Avoid entering sensitive personal documents or payment card numbers in AI prompt fields.
      </p>
    </section>

    <section className="space-y-3 text-sm text-[#241418] leading-relaxed">
      <h2 className="font-display text-2xl font-semibold text-[#5C1022]">4. Data Retention & Inquiries</h2>
      <p className="text-[#665156]">
        You may delete individual budget items, guests, vendors, tables, or saved AI ideas anytime inside your planner. To request deletion of an account or booking record, contact {BUSINESS_INFO.name} on {BUSINESS_INFO.phoneDisplay} ({BUSINESS_INFO.fullAddress}).
      </p>
    </section>
  </main>
);
