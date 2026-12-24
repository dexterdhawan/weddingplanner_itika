import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  LayoutDashboard,
  LogIn,
  LogOut,
  MailWarning,
  Menu,
  UserPlus,
  X,
} from 'lucide-react';
import { PageRoute } from '../types';
import { BUSINESS_INFO } from '../data/catalog';
import { GoldDivider, LotusMedallion } from './WeddingGraphics';

interface HeaderUserSummary {
  displayName?: string | null;
  email?: string | null;
  emailVerified?: boolean;
}

interface HeaderProps {
  route: PageRoute;
  isAuthenticated: boolean;
  user?: HeaderUserSummary | null;
  onNavigate: (route: PageRoute) => void;
  onOpenAuth?: (mode: 'login' | 'signup') => void;
  onLogout?: () => Promise<void> | void;
}

const NAV_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'gallery', label: 'Gallery' },
  { id: 'packages', label: 'Packages' },
  { id: 'book', label: 'Book' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const PublicHeader: React.FC<HeaderProps> = ({
  route,
  isAuthenticated,
  user,
  onNavigate,
  onOpenAuth,
  onLogout,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [menuOpen]);

  const handleNav = (id: PageRoute) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  const handleAuthNav = (mode: 'login' | 'signup') => {
    setMenuOpen(false);
    if (onOpenAuth) {
      onOpenAuth(mode);
    } else {
      onNavigate('auth');
    }
  };

  const handleLogoutClick = async () => {
    if (!onLogout || loggingOut) return;
    setLoggingOut(true);
    try {
      await onLogout();
      setMenuOpen(false);
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 no-print border-b ${
        scrolled
          ? 'bg-[#FAF7F2]/96 backdrop-blur-md border-[#D9CBB5] shadow-[0_6px_24px_-18px_rgba(36,20,24,0.35)]'
          : 'bg-[#FAF7F2]/92 backdrop-blur-sm border-[#E5DAC9]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#5C1022] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#3B0815] transition-colors"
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

        <div ref={menuContainerRef} className="relative flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => (isAuthenticated ? handleNav('planner') : handleAuthNav('login'))}
            className="hidden sm:inline-flex items-center px-4 py-2 bg-[#5C1022] text-[#FAF7F2] text-sm font-medium hover:bg-[#3B0815] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isAuthenticated ? 'Open Planner' : 'Log In'}
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close menu and account options' : 'Open menu and account options'}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 bg-white text-[#5C1022] border border-[#D9CBB5] hover:bg-[#F2ECE1] hover:border-[#5C1022] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {menuOpen && (
            <div
              role="menu"
              aria-label="Account and navigation menu"
              className="absolute right-0 top-[calc(100%+0.5rem)] w-72 bg-white border border-[#D9CBB5] shadow-[0_18px_40px_-14px_rgba(36,20,24,0.28)] z-50 overflow-hidden"
            >
              {/* Prominent Account Section */}
              <div className="p-4 bg-[#FAF7F2] border-b border-[#E5DAC9]">
                {isAuthenticated ? (
                  <div className="space-y-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#665156] mb-1">
                        Signed In
                      </p>
                      <p className="text-sm font-semibold text-[#241418] truncate">
                        {user?.displayName || user?.email || 'Wedding Account'}
                      </p>
                      {user?.email && (
                        <p className="text-xs text-[#665156] truncate">{user.email}</p>
                      )}
                      <div className="mt-2 inline-flex items-center gap-1.5 text-xs">
                        {user?.emailVerified ? (
                          <span className="inline-flex items-center gap-1 text-[#1E5631] font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Email verified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[#9A5B13] font-medium">
                            <MailWarning className="w-3.5 h-3.5" />
                            Email verification pending
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => handleNav('planner')}
                        className="w-full py-2 px-3 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#3B0815] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        {user?.emailVerified === false ? 'Verify Email & Open Planner' : 'Open Wedding Planner'}
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        disabled={loggingOut}
                        onClick={handleLogoutClick}
                        className="w-full py-2 px-3 border border-[#A61C2E]/40 bg-white text-[#A61C2E] text-sm font-medium hover:bg-[#A61C2E]/5 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                      >
                        <LogOut className="w-4 h-4" />
                        {loggingOut ? 'Logging out...' : 'Log Out'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#665156]">
                      Your Account
                    </p>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleAuthNav('login')}
                      className="w-full py-2 px-3 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#3B0815] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <LogIn className="w-4 h-4" />
                      Log In
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleAuthNav('signup')}
                      className="w-full py-2 px-3 border border-[#5C1022]/35 bg-white text-[#5C1022] text-sm font-medium hover:bg-[#5C1022]/5 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <UserPlus className="w-4 h-4" />
                      Create Account
                    </button>
                  </div>
                )}
              </div>

              {/* Navigation Section */}
              <div className="py-2 px-2">
                <p className="px-3 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#665156]">
                  Explore
                </p>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNav('home')}
                  className={`w-full text-left px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    route === 'home'
                      ? 'bg-[#F2ECE1] text-[#5C1022]'
                      : 'text-[#241418] hover:bg-[#FAF7F2] hover:text-[#5C1022]'
                  }`}
                >
                  Home
                </button>
                {NAV_LINKS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitem"
                    onClick={() => handleNav(item.id)}
                    className={`w-full text-left px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                      route === item.id
                        ? 'bg-[#F2ECE1] text-[#5C1022]'
                        : 'text-[#241418] hover:bg-[#FAF7F2] hover:text-[#5C1022]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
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
