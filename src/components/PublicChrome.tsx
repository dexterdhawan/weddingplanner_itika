import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types';
import { BUSINESS_INFO } from '../data/catalog';
import { GoldDivider, LotusMedallion } from './WeddingGraphics';

interface HeaderProps {
  route: PageRoute;
  isAuthenticated: boolean;
  onNavigate: (route: PageRoute) => void;
}

const NAV_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'gallery', label: 'Gallery' },
  { id: 'packages', label: 'Packages' },
  { id: 'book', label: 'Book' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const PublicHeader: React.FC<HeaderProps> = ({ route, isAuthenticated, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: PageRoute) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 no-print border-b ${
        scrolled
          ? 'bg-[#FAF7F2]/96 backdrop-blur-md border-[#D9CBB5] shadow-[0_6px_24px_-18px_rgba(36,20,24,0.35)]'
          : 'bg-[#FAF7F2]/92 backdrop-blur-sm border-[#E5DAC9]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-2xl font-semibold tracking-tight text-[#5C1022] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#3B0815] transition-colors"
        >
          Sanam Light Tent House
        </button>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#665156]"
        >
          {NAV_LINKS.map((item) => {
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors cursor-pointer ${
                  active
                    ? 'text-[#5C1022] border-[#B88A3B]'
                    : 'border-transparent hover:text-[#5C1022] hover:border-[#D9CBB5]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav(isAuthenticated ? 'planner' : 'auth')}
            className="hidden md:inline-flex items-center px-5 py-2 bg-[#5C1022] text-[#FAF7F2] text-sm font-medium hover:bg-[#3B0815] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isAuthenticated ? 'Open Planner' : 'Sign In'}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#5C1022] border border-[#E5DAC9] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5DAC9] bg-[#FAF7F2] px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`text-left py-2.5 text-sm font-medium border-b border-[#E5DAC9]/60 cursor-pointer ${
                route === item.id ? 'text-[#5C1022]' : 'text-[#665156]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav(isAuthenticated ? 'planner' : 'auth')}
            className="mt-3 w-full py-2.5 bg-[#5C1022] text-white text-sm font-medium cursor-pointer"
          >
            {isAuthenticated ? 'Open Planner' : 'Sign In'}
          </button>
        </div>
      )}
    </header>
  );
};

export const PublicFooter: React.FC<{ onNavigate: (route: PageRoute) => void }> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#241116] text-[#F2ECE1] no-print relative overflow-hidden">
      <div className="gold-rule" />
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <LotusMedallion className="w-7 h-7 text-[#E9D9B7] shrink-0" />
            <span className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF7F2] tracking-tight">
              {BUSINESS_INFO.name}
            </span>
          </div>
          <p className="text-sm text-[#D8CBB8]/85 max-w-md leading-relaxed mb-5">
            Architectural wedding marquees, warm valley lighting, carved mandaps, and structured digital planning crafted for celebrations across Kangra, Palampur, and the Dhauladhar valley.
          </p>
          <p className="text-sm text-[#FAF7F2]">{BUSINESS_INFO.fullAddress}</p>
          <p className="text-sm text-[#E9D9B7] font-mono tabular-nums mt-1.5">
            {BUSINESS_INFO.phoneDisplay}
          </p>
          <p className="text-xs text-[#D8CBB8]/70 mt-1">{BUSINESS_INFO.hours}</p>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-wide text-[#E9D9B7] mb-4">Explore</h3>
          <ul className="space-y-2.5 text-sm text-[#F2ECE1]/85">
            <li>
              <button type="button" onClick={() => onNavigate('gallery')} className="hover:text-[#E9D9B7] transition-colors cursor-pointer">
                Setup Portfolio
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('packages')} className="hover:text-[#E9D9B7] transition-colors cursor-pointer">
                Wedding Packages
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('book')} className="hover:text-[#E9D9B7] transition-colors cursor-pointer">
                Smart Booking
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('planner')} className="hover:text-[#E9D9B7] transition-colors cursor-pointer">
                Wedding Planner
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-wide text-[#E9D9B7] mb-4">Information</h3>
          <ul className="space-y-2.5 text-sm text-[#F2ECE1]/85">
            <li>
              <button type="button" onClick={() => onNavigate('about')} className="hover:text-[#E9D9B7] transition-colors cursor-pointer">
                About Us
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('contact')} className="hover:text-[#E9D9B7] transition-colors cursor-pointer">
                Contact Us
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('terms')} className="hover:text-[#E9D9B7] transition-colors cursor-pointer">
                Terms & Conditions
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('privacy')} className="hover:text-[#E9D9B7] transition-colors cursor-pointer">
                Privacy Policy
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <GoldDivider tone="dark" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#D8CBB8]/75">
        <span>© 2026 {BUSINESS_INFO.name}. Jandpur, District Kangra, HP 176081.</span>
        <span>
          MCA 3rd Sem (AI/ML) Project · {BUSINESS_INFO.studentCredit.name} (Roll No. {BUSINESS_INFO.studentCredit.rollNo}) · {BUSINESS_INFO.studentCredit.university}
        </span>
      </div>
    </footer>
  );
};
