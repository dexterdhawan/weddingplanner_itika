import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth, testConnection } from './lib/firebase';
import { BookingDraftPrefill, PageRoute } from './types';
import { needsEmailVerification } from './utils/authHelpers';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PublicFooter, PublicHeader } from './components/PublicChrome';
import { HomeView } from './components/HomeView';
import { GalleryView } from './components/GalleryView';
import { PackagesView } from './components/PackagesView';
import { SmartBookingView } from './components/SmartBookingView';
import { AboutView, ContactView, PrivacyView, TermsView } from './components/InfoPagesView';
import { AuthView } from './components/AuthView';
import { PlannerShell } from './components/planner/PlannerShell';

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [user, setUser] = useState<User | null>(null);
  const [authRevision, setAuthRevision] = useState(0);
  const [authReady, setAuthReady] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingDraftPrefill | undefined>(undefined);
  const [toast, setToast] = useState<string>('');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        void testConnection();
      }
    });
    return unsub;
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? '' : curr));
    }, 3400);
  };

  const navigate = (next: PageRoute) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAuth = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    navigate('auth');
  };

  const handleLogout = async () => {
    await signOut(auth);
    notify('You have been logged out.');
    navigate('home');
  };

  const refreshAuthUser = async () => {
    if (auth.currentUser) {
      await auth.currentUser.reload();
      setUser(auth.currentUser);
      setAuthRevision((prev) => prev + 1);
    }
  };

  const startBooking = (prefill?: BookingDraftPrefill) => {
    setBookingPrefill(prefill);
    navigate('book');
  };

  const headerUser = user
    ? {
        displayName: user.displayName,
        email: user.email,
        emailVerified: user.emailVerified,
      }
    : null;

  const requiresVerification = needsEmailVerification(user);
  const showPlanner = route === 'planner';

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#241418]" data-auth-rev={authRevision}>
        {showPlanner ? (
          !authReady ? (
            <div className="min-h-screen flex items-center justify-center text-sm text-[#665156]">
              Loading workspace...
            </div>
          ) : !user || requiresVerification ? (
            <>
              <PublicHeader
                route="auth"
                isAuthenticated={Boolean(user)}
                user={headerUser}
                onNavigate={navigate}
                onOpenAuth={openAuth}
                onLogout={handleLogout}
              />
              <AuthView
                initialMode={authMode}
                user={user}
                onSuccess={() => navigate('planner')}
                onNavigate={navigate}
                onVerifiedRefresh={refreshAuthUser}
                onNotify={notify}
              />
              <PublicFooter onNavigate={navigate} />
            </>
          ) : (
            <PlannerShell
              user={user}
              onNavigate={navigate}
              onStartBooking={startBooking}
              onLogout={handleLogout}
              onNotify={notify}
            />
          )
        ) : (
          <>
            <PublicHeader
              route={route}
              isAuthenticated={Boolean(user)}
              user={headerUser}
              onNavigate={navigate}
              onOpenAuth={openAuth}
              onLogout={handleLogout}
            />
            <div className="flex-1">
              {route === 'home' && (
                <HomeView
                  onNavigate={navigate}
                  onStartBooking={startBooking}
                  isAuthenticated={Boolean(user)}
                />
              )}
              {route === 'gallery' && <GalleryView onStartBooking={startBooking} />}
              {route === 'packages' && (
                <PackagesView onStartBooking={startBooking} onNavigate={navigate} />
              )}
              {route === 'book' && (
                <SmartBookingView
                  userId={user?.uid || null}
                  userEmail={user?.email || ''}
                  userName={user?.displayName || ''}
                  prefill={bookingPrefill}
                  onNavigate={navigate}
                  onNotify={notify}
                />
              )}
              {route === 'about' && <AboutView onNavigate={navigate} />}
              {route === 'contact' && <ContactView onNotify={notify} />}
              {route === 'terms' && <TermsView />}
              {route === 'privacy' && <PrivacyView />}
              {route === 'auth' && (
                <AuthView
                  initialMode={authMode}
                  user={user}
                  onSuccess={() => navigate('planner')}
                  onNavigate={navigate}
                  onVerifiedRefresh={refreshAuthUser}
                  onNotify={notify}
                />
              )}
            </div>
            <PublicFooter onNavigate={navigate} />
          </>
        )}

        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 bg-[#241418] text-[#FAF7F2] text-sm px-5 py-3 border border-[#B88A3B]/60 shadow-lg no-print"
          >
            {toast}
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
