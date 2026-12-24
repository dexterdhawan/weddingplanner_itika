import React, { useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import { BUSINESS_INFO } from '../data/catalog';
import { PageRoute } from '../types';

interface AuthViewProps {
  onSuccess: () => void;
  onNavigate: (route: PageRoute) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ onSuccess, onNavigate }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const mapAuthError = (err: unknown): string => {
    const code = (err as { code?: string })?.code || '';
    if (code === 'auth/operation-not-allowed') {
      return 'Email/Password sign-in is not yet enabled in Firebase Console. Please use "Continue with Google" below, or enable Email/Password under Firebase Console → Authentication → Sign-in method.';
    }
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      return 'Incorrect email or password. Please check your details and try again.';
    }
    if (code === 'auth/email-already-in-use') {
      return 'An account with this email already exists. Switch to Sign In instead.';
    }
    if (code === 'auth/weak-password') {
      return 'Please choose a password with at least 6 characters.';
    }
    if (code === 'auth/popup-closed-by-user') {
      return 'Sign-in window was closed before completing login.';
    }
    return err instanceof Error ? err.message : 'Unable to sign in right now.';
  };

  const handleGoogle = async () => {
    setError('');
    setBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
      onSuccess();
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (mode === 'signup' && fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    setBusy(true);
    try {
      if (mode === 'signup') {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(cred.user, { displayName: fullName.trim() });
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
      onSuccess();
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-6 py-14">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 border border-[#E5DAC9] bg-white overflow-hidden">
        <div className="md:col-span-5 bg-[#5C1022] text-white p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <p className="text-xs text-[#E9D9B7] mb-3">{BUSINESS_INFO.name}</p>
            <h1 className="font-display text-4xl font-semibold leading-tight">
              Your private wedding planning suite
            </h1>
            <p className="text-sm text-[#F2ECE1]/85 mt-4 leading-relaxed">
              Manage your countdown, INR budget tracker, guest RSVPs, vendor advances, interactive seating chart, and AI decor concepts from any device.
            </p>
          </div>
          <p className="text-xs text-[#E9D9B7]/85 mt-10">
            {BUSINESS_INFO.fullAddress} · {BUSINESS_INFO.phoneDisplay}
          </p>
        </div>

        <div className="md:col-span-7 p-8 sm:p-10">
          <div className="flex border-b border-[#E5DAC9] mb-6" role="tablist" aria-label="Authentication mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`pb-3 px-4 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                mode === 'login'
                  ? 'border-[#5C1022] text-[#5C1022]'
                  : 'border-transparent text-[#665156] hover:text-[#241418]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              onClick={() => {
                setMode('signup');
                setError('');
              }}
              className={`pb-3 px-4 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                mode === 'signup'
                  ? 'border-[#5C1022] text-[#5C1022]'
                  : 'border-transparent text-[#665156] hover:text-[#241418]'
              }`}
            >
              Create Account
            </button>
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={handleGoogle}
            className="w-full py-2.5 px-4 border border-[#E5DAC9] bg-[#FAF7F2] hover:bg-[#F2ECE1] text-sm font-medium text-[#241418] transition-colors flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60"
          >
            <span className="font-semibold text-[#5C1022]" aria-hidden="true">G</span>
            Continue with Google
          </button>

          <div className="flex items-center gap-3 my-6 text-xs text-[#665156]">
            <span className="flex-1 h-px bg-[#E5DAC9]" />
            <span>or use email</span>
            <span className="flex-1 h-px bg-[#E5DAC9]" />
          </div>

          <form onSubmit={handleEmailSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label htmlFor="auth-name" className="block text-xs font-medium text-[#665156] mb-1.5">
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Priya Thakur"
                  className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm focus:border-[#5C1022] focus:outline-none"
                />
              </div>
            )}
            <div>
              <label htmlFor="auth-email" className="block text-xs font-medium text-[#665156] mb-1.5">
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm focus:border-[#5C1022] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="auth-password" className="block text-xs font-medium text-[#665156] mb-1.5">
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm focus:border-[#5C1022] focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-[#A61C2E] bg-[#A61C2E]/8 border border-[#A61C2E]/30 px-3.5 py-2.5 leading-relaxed">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full py-2.5 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {busy ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p className="text-xs text-[#665156] mt-6 leading-relaxed">
            By continuing you agree to our{' '}
            <button type="button" onClick={() => onNavigate('terms')} className="text-[#5C1022] underline cursor-pointer">
              Terms
            </button>{' '}
            and{' '}
            <button type="button" onClick={() => onNavigate('privacy')} className="text-[#5C1022] underline cursor-pointer">
              Privacy Policy
            </button>
            .
          </p>
        </div>
      </div>
    </main>
  );
};
