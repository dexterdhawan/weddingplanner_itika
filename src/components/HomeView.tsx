import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Phone, Camera, Sparkles } from 'lucide-react';
import { BookingDraftPrefill, PageRoute } from '../types';
import { BOOKING_ADDONS, BUSINESS_INFO, GALLERY_ITEMS, HERO_IMAGE, WEDDING_PACKAGES } from '../data/catalog';
import { calculateBookingEstimate, formatINR } from '../utils/plannerMath';
import {
  CeremonyMotifCard,
  DhauladharPavilionScene,
  GoldDivider,
  InteractiveFloorPlanPreview,
  LightingMood,
  LotusMedallion,
} from './WeddingGraphics';

interface HomeViewProps {
  onNavigate: (route: PageRoute) => void;
  onStartBooking: (prefill?: BookingDraftPrefill) => void;
  isAuthenticated: boolean;
}

const CEREMONY_MARQUEE = [
  'Royal Silk Marquees',
  'Four-Pillar Floral Mandaps',
  'Marigold Haldi Courtyards',
  'Fairy-Light Lawn Canopies',
  'Himachali Dham Dining Halls',
  'Temple-Bell Welcome Arches',
  'Silent Power Backup',
  'Live Seating Chart Planner',
];

const MOOD_OPTIONS: { id: LightingMood; label: string }[] = [
  { id: 'twilight', label: 'Twilight Gold' },
  { id: 'dawn', label: 'Dawn Ivory' },
  { id: 'night', label: 'Royal Night' },
];

const SAMPLE_BUDGET_SPLIT = [
  { label: 'Catering & Dham', pct: 32, inr: '₹1,60,000', color: '#5C1022' },
  { label: 'Tent & Marquee', pct: 21, inr: '₹1,04,000', color: '#8A1C35' },
  { label: 'Mandap & Florals', pct: 13, inr: '₹65,000', color: '#B88A3B' },
  { label: 'Lighting & Sound', pct: 9, inr: '₹45,000', color: '#D1AA63' },
];

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onStartBooking,
  isAuthenticated,
}) => {
  const [mood, setMood] = useState<LightingMood>('twilight');
  const [heroView, setHeroView] = useState<'photo' | 'simulator'>('photo');
  const [parallaxY, setParallaxY] = useState(0);

  // Quick interactive estimate state wired to real pricing math
  const [calcPackageId, setCalcPackageId] = useState<string>('gold-kangra');
  const [calcGuests, setCalcGuests] = useState<number>(300);
  const [calcAddOns, setCalcAddOns] = useState<string[]>(['fairy-canopy']);

  const selectedPkg = useMemo(
    () => WEDDING_PACKAGES.find((p) => p.id === calcPackageId) ?? WEDDING_PACKAGES[1],
    [calcPackageId],
  );

  const estimate = useMemo(
    () => calculateBookingEstimate(selectedPkg, calcGuests, calcAddOns, BOOKING_ADDONS),
    [selectedPkg, calcGuests, calcAddOns],
  );

  const featuredSetups = GALLERY_ITEMS.slice(0, 6);

  // Subtle GPU parallax on hero scene
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = Math.min(260, window.scrollY || 0);
        setParallaxY(y * 0.16);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleAddOn = (id: string) => {
    setCalcAddOns((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const capabilitiesReveal = useReveal<HTMLElement>();
  const calcReveal = useReveal<HTMLElement>();
  const portfolioReveal = useReveal<HTMLElement>();
  const processReveal = useReveal<HTMLElement>();

  return (
    <main className="bg-[#FAF7F2]">
      {/* Hero Section: Editorial Ivory Canvas + Interactive Dhauladhar Marquee Stage */}
      <section className="surface-ivory-grain border-b border-[#E5DAC9]">
        <div className="max-w-7xl mx-auto px-6 pt-8 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center animate-rise">
              <div className="flex items-center gap-3 text-xs font-medium tracking-wide text-[#665156] mb-4">
                <LotusMedallion className="w-5 h-5 text-[#B88A3B] shrink-0" />
                <span>
                  {BUSINESS_INFO.village} · {BUSINESS_INFO.district}, HP {BUSINESS_INFO.pincode}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#5C1022] leading-[1.04] tracking-tight mb-5">
                Royal wedding tents and warm valley lighting
              </h1>

              <div className="gold-rule-left mb-5 max-w-xs" />

              <p className="text-[15px] sm:text-base text-[#594449] leading-relaxed max-w-lg mb-7">
                From pleated silk marquees and carved floral mandaps to live INR budget tracking, guest seating, and AI decor planning—every ceremony staged seamlessly across Kangra and Palampur.
              </p>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onStartBooking()}
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 bg-[#5C1022] text-[#FAF7F2] text-sm font-medium hover:bg-[#3B0815] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book Your Event
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(isAuthenticated ? 'planner' : 'gallery')}
                  className="inline-flex items-center justify-center px-4 sm:px-6 py-3 border border-[#5C1022]/30 text-[#5C1022] text-sm font-medium hover:bg-[#F2ECE1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isAuthenticated ? 'Open Planner' : 'Explore Setups'}
                </button>
              </div>

              <div className="mt-7 flex items-center gap-2.5 text-sm text-[#665156]">
                <Phone className="w-4 h-4 text-[#B88A3B] shrink-0" aria-hidden="true" />
                <span>Direct desk:</span>
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="font-mono tabular-nums font-medium text-[#5C1022] hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Interactive Vector / Real Photo Stage Frame */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] lg:min-h-[460px] border border-[#D4C2A6] bg-[#161729] overflow-hidden shadow-[0_24px_48px_-28px_rgba(36,12,18,0.45)] group">
                {heroView === 'photo' ? (
                  <>
                    <img
                      src={HERO_IMAGE}
                      alt="Sanam Light Tent House - Grand Wedding Pandal Setup in Kangra"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35 pointer-events-none" />

                    {/* Authentic Badge */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-black/75 backdrop-blur-sm border border-[#B88A3B]/60 text-[#E9D9B7] text-xs font-medium">
                        <span className="w-2 h-2 rounded-full bg-[#B88A3B] animate-pulse" />
                        Authentic Setup · Kangra Valley, HP
                      </span>
                      <span className="hidden sm:inline-flex items-center px-2.5 py-1 bg-black/60 text-[#FAF7F2] text-[11px] font-mono">
                        Village Jandpur
                      </span>
                    </div>

                    {/* Bottom Photo Caption */}
                    <div className="absolute bottom-4 left-4 right-4 text-[#FAF7F2] pointer-events-none">
                      <p className="font-display text-xl sm:text-2xl font-semibold leading-tight drop-shadow-md">
                        Grand Silk Marquee & Crystal Floral Dome
                      </p>
                      <p className="text-xs sm:text-sm text-[#E9D9B7] mt-1 drop-shadow-sm">
                        Waterproof high-span pandal with illuminated aisle, chandeliers & ceremonial stage
                      </p>
                    </div>
                  </>
                ) : (
                  <DhauladharPavilionScene mood={mood} parallaxY={parallaxY} />
                )}
              </div>

              {/* View Switcher & Lighting Mood Switcher right below the stage */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center bg-[#F2ECE1] border border-[#E5DAC9] p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => setHeroView('photo')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      heroView === 'photo'
                        ? 'bg-[#5C1022] text-[#FAF7F2]'
                        : 'text-[#594449] hover:text-[#5C1022]'
                    }`}
                  >
                    <Camera className="w-3.5 h-3.5" />
                    Real Setup Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroView('simulator')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      heroView === 'simulator'
                        ? 'bg-[#5C1022] text-[#FAF7F2]'
                        : 'text-[#594449] hover:text-[#5C1022]'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Lighting Simulator
                  </button>
                </div>

                {heroView === 'simulator' ? (
                  <div
                    role="tablist"
                    aria-label="Preview lighting mood"
                    className="inline-flex items-center bg-[#F2ECE1] border border-[#E5DAC9] p-1 gap-1"
                  >
                    {MOOD_OPTIONS.map((opt) => {
                      const active = mood === opt.id;
                      return (
                        <button
                          key={opt.id}
                          role="tab"
                          aria-selected={active}
                          type="button"
                          onClick={() => setMood(opt.id)}
                          className={`px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#5C1022] text-[#FAF7F2]'
                              : 'text-[#594449] hover:text-[#5C1022]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <span className="text-xs text-[#665156]">
                    Real wedding pandal decor by Sanam Tent House, Jandpur
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Full-width 4-column editorial proof strip */}
          <div className="mt-14 pt-8 border-t border-[#E5DAC9] grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#5C1022]">
                450+
              </div>
              <p className="text-sm text-[#665156] mt-1">Celebrations staged across Kangra Valley</p>
            </div>
            <div className="lg:border-l lg:border-[#E5DAC9] lg:pl-8">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#5C1022]">
                1,200
              </div>
              <p className="text-sm text-[#665156] mt-1">Maximum marquee guest seating capacity</p>
            </div>
            <div className="lg:border-l lg:border-[#E5DAC9] lg:pl-8">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#5C1022]">
                4 Tiers
              </div>
              <p className="text-sm text-[#665156] mt-1">Transparent INR tent, light & floral plans</p>
            </div>
            <div className="lg:border-l lg:border-[#E5DAC9] lg:pl-8">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#5C1022]">
                24 hr
              </div>
              <p className="text-sm text-[#665156] mt-1">On-site setup, power backup & weather care</p>
            </div>
          </div>
        </div>
      </section>

      {/* Ceremonial Velvet Ribbon Marquee */}
      <div className="surface-maroon-velvet text-[#E9D9B7] border-b border-[#B88A3B]/40 overflow-hidden py-3.5" aria-hidden="true">
        <div className="animate-marquee">
          {[...CEREMONY_MARQUEE, ...CEREMONY_MARQUEE].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="font-display text-lg sm:text-xl tracking-wide whitespace-nowrap px-7 flex items-center gap-7"
            >
              <span>{item}</span>
              <span className="text-[#B88A3B] text-xs">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* Capabilities Asymmetric Bento Showcase */}
      <section
        ref={capabilitiesReveal.ref}
        className={`bg-white border-b border-[#E5DAC9] reveal-block ${capabilitiesReveal.visible ? 'is-visible' : ''}`}
      >
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#B88A3B] mb-2">
                Craft & Planning Platform
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#5C1022] leading-tight">
                Complete wedding planning & tent craftsmanship
              </h2>
            </div>
            <p className="text-sm text-[#665156] leading-relaxed max-w-md">
              Every family booking pairs hands-on execution from our Jandpur crew with a private cloud wedding planner tailored for Indian celebrations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* 01. Architectural Elevation Showcase */}
            <div className="md:col-span-7 border border-[#E5DAC9] bg-[#FAF7F2] p-7 sm:p-8 flex flex-col justify-between card-elevate">
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 items-center">
                <div className="sm:col-span-3">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#241418] mb-2">
                    01. Tent Architecture, Mandaps & Lighting
                  </h3>
                  <p className="text-sm text-[#665156] leading-relaxed">
                    Weather-sealed pleated marquees, carved four-pillar mandaps, marigold haldi courtyards, and warm fairy-light lawn canopies engineered for Kangra terrain and evening valley winds.
                  </p>
                </div>
                <div className="sm:col-span-2 aspect-[4/3] border border-[#D4C2A6] overflow-hidden relative group">
                  <img
                    src="/src/assets/images/real_mandap_decor.jpg"
                    alt="Authentic Carved Four-Pillar Mandap"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 text-[10px] font-medium bg-black/75 text-[#FAF7F2] backdrop-blur-xs">
                    Jandpur Mandap Setup
                  </span>
                </div>
              </div>
              <div className="mt-7 pt-5 border-t border-[#E5DAC9] flex flex-wrap items-center justify-between gap-4 text-xs text-[#665156]">
                <span>Waterproof pandals · Brass chandeliers · Fresh torans</span>
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="text-[#5C1022] font-medium hover:underline cursor-pointer"
                >
                  Browse 9 setup blueprints →
                </button>
              </div>
            </div>

            {/* 02. AI Decor & Live Cost Bar Preview */}
            <div className="md:col-span-5 border border-[#E5DAC9] bg-[#FAF7F2] p-7 sm:p-8 flex flex-col justify-between card-elevate">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#241418] mb-2">
                  02. AI Decor & Budget Studio
                </h3>
                <p className="text-sm text-[#665156] leading-relaxed mb-5">
                  Generate tailored decoration themes, realistic INR splits, and matched Sanam packages before locking your dates.
                </p>

                {/* Crisp illustrative budget split visual */}
                <div className="space-y-2.5 bg-white border border-[#E5DAC9] p-4">
                  {SAMPLE_BUDGET_SPLIT.map((row) => (
                    <div key={row.label}>
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className="text-[#241418] font-medium">{row.label}</span>
                        <span className="font-mono tabular-nums text-[#665156]">{row.inr}</span>
                      </div>
                      <div className="w-full h-1.5 bg-[#F2ECE1] overflow-hidden">
                        <div
                          className="h-full transition-all duration-500"
                          style={{ width: `${row.pct * 3}%`, backgroundColor: row.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-[#E5DAC9] text-xs text-[#665156]">
                <button
                  type="button"
                  onClick={() => onNavigate(isAuthenticated ? 'planner' : 'auth')}
                  className="text-[#5C1022] font-medium hover:underline cursor-pointer"
                >
                  Open AI Wedding Studio →
                </button>
              </div>
            </div>

            {/* 03. Interactive Floor Plan Preview */}
            <div className="md:col-span-5 border border-[#E5DAC9] bg-[#FAF7F2] p-7 sm:p-8 flex flex-col justify-between card-elevate">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#241418] mb-2">
                  03. Interactive Seating Chart
                </h3>
                <p className="text-sm text-[#665156] leading-relaxed mb-5">
                  Arrange round tables, banquet rows, and the VIP stage on a drag-and-drop floor plan with automatic capacity checks.
                </p>
                <InteractiveFloorPlanPreview />
              </div>
              <div className="mt-6 pt-5 border-t border-[#E5DAC9] text-xs text-[#665156]">
                Live seat counts · Drag-to-place tables
              </div>
            </div>

            {/* 04. Countdown, Guests & Vendors */}
            <div className="md:col-span-7 border border-[#E5DAC9] bg-[#FAF7F2] p-7 sm:p-8 flex flex-col justify-between card-elevate">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#241418] mb-2">
                  04. Live Countdown, Budgets, Guests & Vendors
                </h3>
                <p className="text-sm text-[#665156] leading-relaxed max-w-xl mb-6">
                  Keep every rupee accounted for in INR, organize family RSVPs with meal preferences, track vendor advances, and export clean CSV sheets for family reviews.
                </p>

                <div className="grid grid-cols-3 gap-3 bg-white border border-[#E5DAC9] p-4 sm:p-5">
                  <div>
                    <p className="text-[11px] text-[#665156]">Expense Ledger</p>
                    <p className="font-mono tabular-nums text-base sm:text-lg font-medium text-[#5C1022] mt-1">
                      ₹5,00,000
                    </p>
                    <p className="text-[11px] text-[#665156] mt-0.5">Sample target</p>
                  </div>
                  <div className="border-l border-[#E5DAC9] pl-3 sm:pl-4">
                    <p className="text-[11px] text-[#665156]">Guest Tracking</p>
                    <p className="font-mono tabular-nums text-base sm:text-lg font-medium text-[#5C1022] mt-1">
                      Veg · Jain
                    </p>
                    <p className="text-[11px] text-[#665156] mt-0.5">RSVP & meals</p>
                  </div>
                  <div className="border-l border-[#E5DAC9] pl-3 sm:pl-4">
                    <p className="text-[11px] text-[#665156]">Vendor Ledger</p>
                    <p className="font-mono tabular-nums text-base sm:text-lg font-medium text-[#5C1022] mt-1">
                      Balances
                    </p>
                    <p className="text-[11px] text-[#665156] mt-0.5">Advances & CSV</p>
                  </div>
                </div>
              </div>
              <div className="mt-7 pt-5 border-t border-[#E5DAC9] flex flex-wrap items-center justify-between gap-4 text-xs text-[#665156]">
                <span>Synced across devices with secure login</span>
                <button
                  type="button"
                  onClick={() => onNavigate(isAuthenticated ? 'planner' : 'auth')}
                  className="text-[#5C1022] font-medium hover:underline cursor-pointer"
                >
                  Start planning free →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Instant INR Wedding Estimate Band */}
      <section
        ref={calcReveal.ref}
        className={`surface-ivory-grain border-b border-[#E5DAC9] reveal-block ${calcReveal.visible ? 'is-visible' : ''}`}
      >
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-wide text-[#B88A3B] mb-2">
                Interactive Estimator
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#5C1022] mb-3">
                Estimate your wedding setup in seconds
              </h2>
              <p className="text-sm text-[#665156] leading-relaxed max-w-xl mb-8">
                Slide your expected guest count, compare package tiers, and toggle lighting or mandap add-ons to preview a transparent INR quote before opening Smart Booking.
              </p>

              {/* Package selector tabs */}
              <div className="mb-7">
                <span className="block text-xs font-medium text-[#665156] mb-3">1. Select Package Tier</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {WEDDING_PACKAGES.map((pkg) => {
                    const active = pkg.id === calcPackageId;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setCalcPackageId(pkg.id)}
                        className={`text-left p-4 border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#5C1022] text-[#FAF7F2] border-[#5C1022]'
                            : 'bg-white text-[#241418] border-[#E5DAC9] hover:border-[#B88A3B]'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display text-xl font-semibold">{pkg.name}</span>
                          <span
                            className={`font-mono text-xs tabular-nums ${
                              active ? 'text-[#E9D9B7]' : 'text-[#5C1022]'
                            }`}
                          >
                            {formatINR(pkg.baseInr)}
                          </span>
                        </div>
                        <p
                          className={`text-xs mt-1 tabular-nums ${
                            active ? 'text-[#F2ECE1]/80' : 'text-[#665156]'
                          }`}
                        >
                          {pkg.guestRange} · + {formatINR(pkg.perGuestInr)} / guest
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Guest Slider */}
              <div className="mb-7 bg-white border border-[#E5DAC9] p-5">
                <div className="flex items-baseline justify-between gap-3 mb-4">
                  <label htmlFor="home-guest-slider" className="text-xs font-medium text-[#665156]">
                    2. Expected Guest Count
                  </label>
                  <span className="font-mono tabular-nums text-2xl font-medium text-[#5C1022]">
                    {calcGuests} guests
                  </span>
                </div>
                <input
                  id="home-guest-slider"
                  type="range"
                  min={80}
                  max={1000}
                  step={20}
                  value={calcGuests}
                  onChange={(e) => setCalcGuests(Number(e.target.value))}
                  className="sanam-slider"
                />
                <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#665156] mt-2">
                  <span>80</span>
                  <span>300</span>
                  <span>600</span>
                  <span>1,000</span>
                </div>
              </div>

              {/* Quick Add-ons */}
              <div>
                <span className="block text-xs font-medium text-[#665156] mb-3">
                  3. Popular Add-On Installations
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {BOOKING_ADDONS.slice(0, 4).map((addon) => {
                    const checked = calcAddOns.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddOn(addon.id)}
                        className={`flex items-center justify-between gap-3 px-4 py-3 border text-left transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#F2ECE1] border-[#B88A3B] text-[#241418]'
                            : 'bg-white border-[#E5DAC9] text-[#594449] hover:border-[#B88A3B]/60'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 text-sm font-medium">
                          <span
                            className={`w-4 h-4 flex items-center justify-center border shrink-0 ${
                              checked
                                ? 'bg-[#5C1022] border-[#5C1022] text-white'
                                : 'border-[#CFC1AA] bg-white'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" />}
                          </span>
                          <span className="truncate">{addon.label}</span>
                        </span>
                        <span className="font-mono text-xs tabular-nums text-[#5C1022] shrink-0">
                          +{formatINR(addon.priceInr)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Quote Summary Panel */}
            <div className="lg:col-span-5 surface-maroon-velvet text-[#FAF7F2] p-8 border border-[#B88A3B]/45 shadow-[0_24px_48px_-28px_rgba(36,12,18,0.5)]">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs tracking-wide text-[#E9D9B7]">Instant Quote Summary</span>
                <LotusMedallion className="w-6 h-6 text-[#E9D9B7]/85" />
              </div>

              <h3 className="font-display text-3xl font-semibold text-[#FAF7F2]">
                {selectedPkg.name}
              </h3>
              <p className="text-xs text-[#E9D9B7]/85 mt-1">{selectedPkg.idealFor}</p>

              <div className="my-6 py-5 border-y border-[#E9D9B7]/20 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#F2ECE1]/80">Base tent & lighting package</span>
                  <span className="font-mono tabular-nums">{formatINR(estimate.baseInr)}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#F2ECE1]/80">
                    Guest seating ({calcGuests} × {formatINR(selectedPkg.perGuestInr)})
                  </span>
                  <span className="font-mono tabular-nums">{formatINR(estimate.guestChargeInr)}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#F2ECE1]/80">
                    Selected add-ons ({calcAddOns.length})
                  </span>
                  <span className="font-mono tabular-nums">{formatINR(estimate.addOnsInr)}</span>
                </div>
              </div>

              <div className="flex items-baseline justify-between gap-4 mb-2">
                <span className="text-sm text-[#E9D9B7] whitespace-nowrap">Estimated Total</span>
                <span className="font-mono tabular-nums text-2xl xl:text-3xl font-medium text-[#FAF7F2] whitespace-nowrap">
                  {formatINR(estimate.totalInr)}
                </span>
              </div>
              <p className="text-xs text-[#F2ECE1]/70 tabular-nums mb-7">
                Suggested booking advance (25%): {formatINR(estimate.advanceSuggestedInr)}
              </p>

              <button
                type="button"
                onClick={() =>
                  onStartBooking({
                    packageId: calcPackageId,
                    guestCount: calcGuests,
                    addOnIds: calcAddOns,
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#FAF7F2] text-[#5C1022] text-sm font-medium hover:bg-[#E9D9B7] transition-colors cursor-pointer"
              >
                Continue to Smart Booking
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-[#F2ECE1]/65 mt-3 text-center">
                Final quotes confirmed after site survey in Kangra Valley.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Setup Portfolio (Zero AI Images) */}
      <section
        ref={portfolioReveal.ref}
        className={`bg-white border-b border-[#E5DAC9] reveal-block ${portfolioReveal.visible ? 'is-visible' : ''}`}
      >
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#B88A3B] mb-2">
                Ground Craftsmanship & Gallery
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#5C1022]">
                Signature Setups & Real Gallery
              </h2>
              <p className="text-sm text-[#665156] mt-2 max-w-xl">
                Authentic wedding photography and architectural setups across Kangra Valley and Palampur—from village welcome gates and carved mandaps to grand starlight marquee lawns.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="text-sm font-medium text-[#5C1022] border-b border-[#B88A3B] pb-0.5 self-start sm:self-auto whitespace-nowrap cursor-pointer"
            >
              Open full portfolio
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredSetups.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('gallery')}
                className="group text-left bg-[#FAF7F2] border border-[#E5DAC9] overflow-hidden cursor-pointer card-elevate flex flex-col justify-between"
              >
                <div className="aspect-[16/11] w-full overflow-hidden border-b border-[#E5DAC9] bg-[#161729] relative">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${item.imagePosition || 'object-center'} transition-transform duration-700 group-hover:scale-105`}
                    />
                  ) : (
                    <CeremonyMotifCard
                      category={item.category}
                      palette={item.palette}
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute bottom-2 left-2 px-2.5 py-1 text-[11px] font-medium bg-black/70 text-[#FAF7F2] backdrop-blur-xs flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B88A3B]"></span>
                    {item.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#665156]">
                      {item.category} · {item.location}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#241418] mt-1">
                      {item.title}
                    </h3>
                  </div>
                  <div className="mt-4 pt-3.5 border-t border-[#E5DAC9] flex items-center justify-between gap-3">
                    <span className="font-mono tabular-nums text-xs font-medium text-[#5C1022]">
                      From {formatINR(item.estimateInr)}
                    </span>
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      {item.palette.map((hex) => (
                        <span
                          key={hex}
                          className="w-3.5 h-3.5 border border-[#D4C2A6]"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Preview */}
      <section className="bg-[#F2ECE1]/65 border-b border-[#E5DAC9]">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#B88A3B] mb-2">
                Clear INR Pricing
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#5C1022]">
                Signature Wedding Packages
              </h2>
              <p className="text-sm text-[#665156] mt-2">
                Four structured tent, lighting, and floral tiers designed for intimate home courtyards to multi-day lawn weddings.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('packages')}
              className="text-sm font-medium text-[#5C1022] border-b border-[#B88A3B] pb-0.5 self-start sm:self-auto whitespace-nowrap cursor-pointer"
            >
              Compare inclusions
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WEDDING_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`p-7 flex flex-col justify-between border card-elevate ${
                  pkg.featured
                    ? 'surface-maroon-velvet text-[#FAF7F2] border-[#B88A3B]'
                    : 'bg-white text-[#241418] border-[#E5DAC9]'
                }`}
              >
                <div>
                  <p
                    className={`text-xs mb-2 ${
                      pkg.featured ? 'text-[#E9D9B7]' : 'text-[#665156]'
                    }`}
                  >
                    {pkg.featured ? 'Most popular · ' : ''}
                    {pkg.guestRange}
                  </p>
                  <h3 className="font-display text-2xl font-semibold">{pkg.name}</h3>
                  <p
                    className={`font-mono tabular-nums text-2xl font-medium mt-3 ${
                      pkg.featured ? 'text-[#FAF7F2]' : 'text-[#5C1022]'
                    }`}
                  >
                    {formatINR(pkg.baseInr)}
                  </p>
                  <p
                    className={`text-xs tabular-nums ${
                      pkg.featured ? 'text-[#E9D9B7]/85' : 'text-[#665156]'
                    }`}
                  >
                    + {formatINR(pkg.perGuestInr)} per guest
                  </p>
                  <p
                    className={`text-sm leading-relaxed mt-4 ${
                      pkg.featured ? 'text-[#F2ECE1]/85' : 'text-[#665156]'
                    }`}
                  >
                    {pkg.tagline}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onStartBooking({ packageId: pkg.id })}
                  className={`mt-7 w-full py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    pkg.featured
                      ? 'bg-[#FAF7F2] text-[#5C1022] hover:bg-[#E9D9B7]'
                      : 'border border-[#E5DAC9] text-[#5C1022] hover:bg-[#FAF7F2]'
                  }`}
                >
                  Select Package
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Execution Process */}
      <section
        ref={processReveal.ref}
        className={`bg-[#FAF7F2] reveal-block ${processReveal.visible ? 'is-visible' : ''}`}
      >
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-xl mb-12">
            <p className="text-xs font-medium tracking-wide text-[#B88A3B] mb-2">
              How We Work
            </p>
            <h2 className="font-display text-4xl font-semibold text-[#5C1022]">
              From first phone call to final phera
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: '01.',
                title: 'Share dates & guest count',
                body: 'Use the Smart Booking form or call +91 70183 45078 to lock availability for your lawn, courtyard, or wedding estate in Kangra.',
              },
              {
                num: '02.',
                title: 'Shape layout, budget & AI decor',
                body: 'Sign in to plan your rupee-by-rupee budget, track RSVPs, arrange banquet seating tables, and generate custom decoration themes.',
              },
              {
                num: '03.',
                title: 'Supervised setup & 24-hour care',
                body: 'Our Jandpur crew handles transport, waterproof marquee erection, chandelier lighting, silent power backup, and dismantling.',
              },
            ].map((step) => (
              <div key={step.num} className="pt-6 border-t border-[#D9CBB5]">
                <p className="font-mono tabular-nums text-xs text-[#B88A3B] mb-2">{step.num}</p>
                <h3 className="font-display text-2xl font-semibold text-[#241418] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#665156] leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grand Final Call to Action */}
      <section className="surface-maroon-velvet text-[#FAF7F2] relative overflow-hidden">
        {/* Subtle rotating thin-stroke medallion accent on edge */}
        <div
          className="pointer-events-none hidden lg:block absolute -right-24 -bottom-24 text-[#E9D9B7]/12 animate-mandala"
          aria-hidden="true"
        >
          <LotusMedallion className="w-80 h-80" />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <GoldDivider tone="dark" className="mb-12 max-w-md" />
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
            <div className="max-w-xl">
              <p className="text-xs tracking-wide text-[#E9D9B7] mb-3">
                {BUSINESS_INFO.fullAddress}
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-tight">
                Reserve your wedding dates in Kangra Valley
              </h2>
              <p className="text-sm text-[#F2ECE1]/85 mt-4 leading-relaxed">
                Speak directly with Sanam Light Tent House on {BUSINESS_INFO.phoneDisplay} or create a smart booking inquiry with instant INR cost calculation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onStartBooking()}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FAF7F2] text-[#5C1022] text-sm font-medium hover:bg-[#E9D9B7] transition-colors cursor-pointer whitespace-nowrap"
              >
                Open Smart Booking
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 border border-[#E9D9B7]/45 text-[#FAF7F2] text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                Contact Team
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
