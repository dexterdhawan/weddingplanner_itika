import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  LayoutDashboard,
  Wallet,
  Users,
  Briefcase,
  LayoutGrid,
  Sparkles,
  CalendarCheck,
  ShieldCheck,
  LogOut,
  ArrowLeft,
  Menu,
  X,
  CheckCircle2,
  PanelLeft,
} from 'lucide-react';
import { User, signOut } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import {
  BookingDraftPrefill,
  BookingRecord,
  BookingStatus,
  ContactInquiry,
  ExpenseItem,
  GuestRecord,
  InquiryStatus,
  PageRoute,
  PlannerSection,
  SavedIdea,
  SeatingTable,
  UserProfile,
  VendorRecord,
} from '../../types';
import {
  batchCreateExpenses,
  checkIsAdmin,
  deleteAiIdea,
  deleteExpense,
  deleteGuest,
  deleteTableAndUnseat,
  deleteVendor,
  ensureUserProfile,
  fetchAllBookingsAdmin,
  fetchAllInquiriesAdmin,
  fetchExpenses,
  fetchGuests,
  fetchSavedIdeas,
  fetchTables,
  fetchUserBookings,
  fetchVendors,
  saveAiIdea,
  saveExpense,
  saveGuest,
  saveTable,
  saveVendor,
  seedStarterExpenses,
  updateBookingStatus,
  updateInquiryStatus,
  updateUserProfile,
} from '../../lib/firestoreRepo';
import { ADMIN_EMAIL } from '../../data/catalog';
import { OverviewPanel } from './OverviewPanel';
import { BudgetPanel } from './BudgetPanel';
import { GuestsPanel } from './GuestsPanel';
import { VendorsPanel } from './VendorsPanel';
import { SeatingChartPanel } from './SeatingChartPanel';
import { AiStudioPanel } from './AiStudioPanel';
import { BookingsPanel } from './BookingsPanel';
import { AdminPanel } from './AdminPanel';

interface PlannerShellProps {
  user: User;
  onNavigate: (route: PageRoute) => void;
  onStartBooking: (prefill?: BookingDraftPrefill) => void;
  onLogout?: () => Promise<void> | void;
  onNotify: (msg: string) => void;
}

export const PlannerShell: React.FC<PlannerShellProps> = ({
  user,
  onNavigate,
  onStartBooking,
  onLogout,
  onNotify,
}) => {
  const [section, setSection] = useState<PlannerSection>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [expenses, setExpenses] = useState<ExpenseItem[]>([]);
  const [guests, setGuests] = useState<GuestRecord[]>([]);
  const [vendors, setVendors] = useState<VendorRecord[]>([]);
  const [tables, setTables] = useState<SeatingTable[]>([]);
  const [savedIdeas, setSavedIdeas] = useState<SavedIdea[]>([]);
  const [myBookings, setMyBookings] = useState<BookingRecord[]>([]);
  const [adminBookings, setAdminBookings] = useState<BookingRecord[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const uid = user.uid;
      const email = user.email || '';
      const adminByEmail = email === ADMIN_EMAIL && user.emailVerified;
      const [prof, adminDoc, exps, gsts, vnds, tbls, ideas, bks] = await Promise.all([
        ensureUserProfile(uid, email, user.displayName || ''),
        checkIsAdmin(uid),
        fetchExpenses(uid),
        fetchGuests(uid),
        fetchVendors(uid),
        fetchTables(uid),
        fetchSavedIdeas(uid),
        fetchUserBookings(uid),
      ]);
      const adminFlag = adminByEmail || adminDoc;
      setProfile(prof);
      setIsAdmin(adminFlag);
      setExpenses(exps);
      setGuests(gsts);
      setVendors(vnds);
      setTables(tbls);
      setSavedIdeas(ideas);
      setMyBookings(bks);

      if (adminFlag) {
        const [allBk, allInq] = await Promise.all([
          fetchAllBookingsAdmin(),
          fetchAllInquiriesAdmin(),
        ]);
        setAdminBookings(allBk);
        setInquiries(allInq);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message.toLowerCase() : '';
      if (
        msg.includes('offline') ||
        msg.includes('unavailable') ||
        msg.includes('could not reach')
      ) {
        setLoadError(
          'Unable to reach the cloud database right now. Check your internet connection or any VPN/ad-blocker/firewall blocking firestore.googleapis.com, then click Retry Loading.',
        );
      } else {
        setLoadError('We could not load your wedding workspace from the cloud. Please retry.');
      }
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const navItems: { id: PlannerSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'budget', label: 'Budget Tracker', icon: Wallet },
    { id: 'guests', label: 'Guests', icon: Users },
    { id: 'vendors', label: 'Vendors', icon: Briefcase },
    { id: 'seating', label: 'Seating Chart', icon: LayoutGrid },
    { id: 'ai', label: 'AI Studio', icon: Sparkles },
    { id: 'bookings', label: 'My Bookings', icon: CalendarCheck },
    ...(isAdmin ? [{ id: 'admin' as PlannerSection, label: 'Admin Panel', icon: ShieldCheck }] : []),
  ];

  useEffect(() => {
    if (!accountMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setAccountMenuOpen(false);
    };
    const onClickOutside = (event: MouseEvent) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(event.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [accountMenuOpen]);

  const handleSelectSection = (id: PlannerSection) => {
    setSection(id);
    setSidebarOpen(false);
  };

  const handleSignOut = async () => {
    setAccountMenuOpen(false);
    if (onLogout) {
      await onLogout();
      return;
    }
    await signOut(auth);
    onNavigate('home');
  };

  const currentLabel = navItems.find((n) => n.id === section)?.label || 'Overview';

  return (
    <div className="min-h-screen bg-[#FAF7F2] flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 bg-white border-r border-[#E5DAC9] flex flex-col justify-between transition-transform duration-200 no-print ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 overflow-y-auto">
          <div className="flex items-center justify-between gap-2 pb-5 border-b border-[#E5DAC9]">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-2xl font-semibold text-[#5C1022] text-left leading-tight cursor-pointer"
            >
              Sanam Planner
            </button>
            <button
              type="button"
              aria-label="Close sidebar"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 text-[#665156]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav aria-label="Planner sections" className="mt-5 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectSection(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#5C1022] text-white'
                      : 'text-[#665156] hover:bg-[#FAF7F2] hover:text-[#241418]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-5 border-t border-[#E5DAC9] space-y-3">
          <div className="text-xs">
            <p className="font-medium text-[#241418] truncate">{profile?.displayName || user.email}</p>
            <p className="text-[#665156] truncate">{user.email}</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 text-xs text-[#665156] hover:text-[#5C1022] py-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Website
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="flex items-center gap-2 text-xs text-[#A61C2E] hover:underline py-1 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-white border-b border-[#E5DAC9] px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open planner sections"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-2 border border-[#E5DAC9] text-xs font-medium text-[#5C1022] cursor-pointer"
            >
              <PanelLeft className="w-4 h-4" />
              Sections
            </button>
            <div className="text-sm text-[#665156] truncate">
              Planner <span className="mx-1.5">/</span>{' '}
              <span className="font-medium text-[#241418]">{currentLabel}</span>
            </div>
          </div>

          <div ref={accountMenuRef} className="relative flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onStartBooking()}
              className="hidden sm:inline-flex items-center px-4 py-2 bg-[#5C1022] text-white text-xs sm:text-sm font-medium hover:bg-[#460B19] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Tent & Decor
            </button>

            <button
              type="button"
              aria-label={accountMenuOpen ? 'Close account menu' : 'Open account menu'}
              aria-expanded={accountMenuOpen}
              aria-haspopup="menu"
              onClick={() => setAccountMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-10 h-10 bg-white text-[#5C1022] border border-[#D9CBB5] hover:bg-[#F2ECE1] hover:border-[#5C1022] transition-colors cursor-pointer"
            >
              {accountMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {accountMenuOpen && (
              <div
                role="menu"
                aria-label="Planner account menu"
                className="absolute right-0 top-[calc(100%+0.5rem)] w-64 bg-white border border-[#D9CBB5] shadow-[0_18px_40px_-14px_rgba(36,20,24,0.28)] z-50 overflow-hidden"
              >
                <div className="p-4 bg-[#FAF7F2] border-b border-[#E5DAC9]">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#665156] mb-1">
                    Signed In
                  </p>
                  <p className="text-sm font-semibold text-[#241418] truncate">
                    {profile?.displayName || user.email}
                  </p>
                  <p className="text-xs text-[#665156] truncate">{user.email}</p>
                  {user.emailVerified && (
                    <span className="mt-2 inline-flex items-center gap-1 text-xs text-[#1E5631] font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Email verified
                    </span>
                  )}
                </div>
                <div className="p-2 space-y-1">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setAccountMenuOpen(false);
                      onStartBooking();
                    }}
                    className="sm:hidden w-full text-left px-3 py-2 text-sm font-medium text-[#241418] hover:bg-[#FAF7F2] hover:text-[#5C1022] flex items-center gap-2 cursor-pointer"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    Book Tent & Decor
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setAccountMenuOpen(false);
                      onNavigate('home');
                    }}
                    className="w-full text-left px-3 py-2 text-sm font-medium text-[#241418] hover:bg-[#FAF7F2] hover:text-[#5C1022] flex items-center gap-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Website
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleSignOut}
                    className="w-full text-left px-3 py-2 text-sm font-medium text-[#A61C2E] hover:bg-[#A61C2E]/5 flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Log Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {loading ? (
            <div className="space-y-4">
              <div className="h-36 bg-[#F2ECE1] animate-pulse" />
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-24 bg-[#F2ECE1] animate-pulse" />
                ))}
              </div>
            </div>
          ) : loadError || !profile ? (
            <div className="bg-white border border-[#E5DAC9] p-10 text-center">
              <p className="text-sm text-[#A61C2E] mb-4">{loadError || 'Unable to load profile.'}</p>
              <button
                type="button"
                onClick={loadAll}
                className="px-5 py-2.5 bg-[#5C1022] text-white text-sm cursor-pointer"
              >
                Retry Loading
              </button>
            </div>
          ) : (
            <>
              {section === 'overview' && (
                <OverviewPanel
                  profile={profile}
                  expenses={expenses}
                  guests={guests}
                  vendors={vendors}
                  bookings={myBookings}
                  onUpdateProfile={async (updates) => {
                    await updateUserProfile(user.uid, updates);
                    setProfile((prev) => (prev ? { ...prev, ...updates } : prev));
                    onNotify('Wedding details updated.');
                  }}
                  onSelectSection={setSection}
                  onStartBooking={() => onStartBooking()}
                />
              )}

              {section === 'budget' && (
                <BudgetPanel
                  targetBudgetInr={profile.totalBudgetInr}
                  expenses={expenses}
                  onSave={async (item, existingId) => {
                    const saved = await saveExpense(user.uid, item, existingId);
                    setExpenses((prev) =>
                      existingId ? prev.map((x) => (x.id === existingId ? saved : x)) : [saved, ...prev],
                    );
                    onNotify(existingId ? 'Expense updated.' : 'Expense added.');
                  }}
                  onDelete={async (id) => {
                    await deleteExpense(user.uid, id);
                    setExpenses((prev) => prev.filter((x) => x.id !== id));
                    onNotify('Expense removed.');
                  }}
                  onSeedTemplate={async () => {
                    await seedStarterExpenses(user.uid, profile.totalBudgetInr);
                    setExpenses(await fetchExpenses(user.uid));
                    onNotify('Starter Kangra budget loaded.');
                  }}
                />
              )}

              {section === 'guests' && (
                <GuestsPanel
                  guests={guests}
                  tables={tables}
                  onSave={async (guest, existingId) => {
                    const saved = await saveGuest(user.uid, guest, existingId);
                    setGuests((prev) =>
                      existingId ? prev.map((g) => (g.id === existingId ? saved : g)) : [saved, ...prev],
                    );
                    onNotify(existingId ? 'Guest updated.' : 'Guest added.');
                  }}
                  onDelete={async (id) => {
                    await deleteGuest(user.uid, id);
                    setGuests((prev) => prev.filter((g) => g.id !== id));
                    onNotify('Guest removed.');
                  }}
                />
              )}

              {section === 'vendors' && (
                <VendorsPanel
                  vendors={vendors}
                  onSave={async (v, existingId) => {
                    const saved = await saveVendor(user.uid, v, existingId);
                    setVendors((prev) =>
                      existingId ? prev.map((x) => (x.id === existingId ? saved : x)) : [saved, ...prev],
                    );
                    onNotify(existingId ? 'Vendor updated.' : 'Vendor added.');
                  }}
                  onDelete={async (id) => {
                    await deleteVendor(user.uid, id);
                    setVendors((prev) => prev.filter((x) => x.id !== id));
                    onNotify('Vendor removed.');
                  }}
                />
              )}

              {section === 'seating' && (
                <SeatingChartPanel
                  tables={tables}
                  guests={guests}
                  onSaveTable={async (tbl, existingId) => {
                    const saved = await saveTable(user.uid, tbl, existingId);
                    setTables((prev) =>
                      existingId ? prev.map((x) => (x.id === existingId ? saved : x)) : [...prev, saved],
                    );
                  }}
                  onDeleteTable={async (tableId, seatedIds) => {
                    await deleteTableAndUnseat(user.uid, tableId, seatedIds);
                    setTables((prev) => prev.filter((x) => x.id !== tableId));
                    setGuests((prev) =>
                      prev.map((g) => (g.tableId === tableId ? { ...g, tableId: '' } : g)),
                    );
                    onNotify('Table removed.');
                  }}
                  onAssignGuest={async (guest, tableId) => {
                    const updated = await saveGuest(
                      user.uid,
                      {
                        name: guest.name,
                        side: guest.side,
                        phone: guest.phone,
                        rsvp: guest.rsvp,
                        meal: guest.meal,
                        partySize: guest.partySize,
                        tableId,
                        notes: guest.notes,
                      },
                      guest.id,
                    );
                    setGuests((prev) => prev.map((g) => (g.id === guest.id ? updated : g)));
                  }}
                />
              )}

              {section === 'ai' && (
                <AiStudioPanel
                  defaultBudgetInr={profile.totalBudgetInr}
                  defaultGuests={profile.expectedGuests}
                  savedIdeas={savedIdeas}
                  onSaveIdea={async (idea) => {
                    const saved = await saveAiIdea(user.uid, idea);
                    setSavedIdeas((prev) => [saved, ...prev]);
                    onNotify('AI idea saved to your board.');
                  }}
                  onDeleteIdea={async (id) => {
                    await deleteAiIdea(user.uid, id);
                    setSavedIdeas((prev) => prev.filter((x) => x.id !== id));
                    onNotify('Saved idea removed.');
                  }}
                  onApplyBudget={async (items) => {
                    await batchCreateExpenses(user.uid, items);
                    setExpenses(await fetchExpenses(user.uid));
                    onNotify('Predicted INR allocations added to Budget Tracker.');
                  }}
                  onStartBooking={onStartBooking}
                />
              )}

              {section === 'bookings' && (
                <BookingsPanel
                  bookings={myBookings}
                  onStartBooking={() => onStartBooking()}
                  onCancelBooking={async (bk) => {
                    await updateBookingStatus(bk.id, 'Cancelled', '', false);
                    setMyBookings((prev) =>
                      prev.map((x) => (x.id === bk.id ? { ...x, status: 'Cancelled' } : x)),
                    );
                    onNotify(`Booking ${bk.referenceCode} cancelled.`);
                  }}
                />
              )}

              {section === 'admin' && isAdmin && (
                <AdminPanel
                  bookings={adminBookings}
                  inquiries={inquiries}
                  onUpdateBooking={async (id, status: BookingStatus, adminNotes: string) => {
                    await updateBookingStatus(id, status, adminNotes, true);
                    setAdminBookings((prev) =>
                      prev.map((x) => (x.id === id ? { ...x, status, adminNotes } : x)),
                    );
                    onNotify('Booking updated.');
                  }}
                  onUpdateInquiry={async (id, status: InquiryStatus) => {
                    await updateInquiryStatus(id, status);
                    setInquiries((prev) =>
                      prev.map((x) => (x.id === id ? { ...x, status } : x)),
                    );
                    onNotify('Inquiry status updated.');
                  }}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};
