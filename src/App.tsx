import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './lib/firebase';
import { BookingDraftPrefill, PageRoute } from './types';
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
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingDraftPrefill | undefined>(undefined);
  const [toast, setToast] = useState<string>('');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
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

  const startBooking = (prefill?: BookingDraftPrefill) => {
    setBookingPrefill(prefill);
    navigate('book');
  };

  const showPlanner = route === 'planner';

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#241418]">
        {showPlanner ? (
          !authReady ? (
            <div className="min-h-screen flex items-center justify-center text-sm text-[#665156]">
              Loading workspace...
            </div>
          ) : !user ? (
            <>
              <PublicHeader route="auth" isAuthenticated={false} onNavigate={navigate} />
              <AuthView onSuccess={() => navigate('planner')} onNavigate={navigate} />
              <PublicFooter onNavigate={navigate} />
            </>
          ) : (
            <PlannerShell
              user={user}
              onNavigate={navigate}
              onStartBooking={startBooking}
              onNotify={notify}
            />
          )
        ) : (
          <>
            <PublicHeader route={route} isAuthenticated={Boolean(user)} onNavigate={navigate} />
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
                <AuthView onSuccess={() => navigate('planner')} onNavigate={navigate} />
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
