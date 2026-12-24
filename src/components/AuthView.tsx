import React, { useEffect, useState } from 'react';
import {
  User,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { LogOut, MailCheck, RefreshCw } from 'lucide-react';
import { auth, googleProvider } from '../lib/firebase';
import { BUSINESS_INFO } from '../data/catalog';
import { PageRoute } from '../types';
import {
  isValidEmailFormat,
  mapAuthErrorMessage,
  needsEmailVerification,
  validateLoginInput,
  validateSignupInput,
} from '../utils/authHelpers';

interface AuthViewProps {
  initialMode?: 'login' | 'signup';
  user?: User | null;
  onSuccess: () => void;
  onNavigate: (route: PageRoute) => void;
  onVerifiedRefresh?: () => Promise<void> | void;
  onNotify?: (msg: string) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({
  initialMode = 'login',
  user,
  onSuccess,
  onNavigate,
  onVerifiedRefresh,
  onNotify,
}) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'reset'>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [pendingVerifyEmail, setPendingVerifyEmail] = useState<string | null>(null);
  const [lastSentAt, setLastSentAt] = useState<string | null>(null);
  const [cooldownSec, setCooldownSec] = useState(0);

  useEffect(() => {
    setMode(initialMode);
    setError('');
    setNotice('');
  }, [initialMode]);

  useEffect(() => {
    if (cooldownSec <= 0) return;
    const timer = window.setInterval(() => {
      setCooldownSec((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownSec]);

  const activeUser = user || auth.currentUser;
  const showVerifyScreen =
    Boolean(pendingVerifyEmail) || needsEmailVerification(activeUser);
  const verifyTargetEmail = pendingVerifyEmail || activeUser?.email || email.trim();

  const handleGoogle = async () => {
    setError('');
    setNotice('');
    setBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
      setPendingVerifyEmail(null);
      onNotify?.('Signed in with Google.');
      onSuccess();
    } catch (err) {
      setError(mapAuthErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (mode === 'reset') {
      if (!isValidEmailFormat(email)) {
        setError('Please enter a valid email address.');
        return;
      }
      setBusy(true);
      try {
        await sendPasswordResetEmail(auth, email.trim());
        setNotice(
          `Password reset link sent to ${email.trim()}. Check your inbox (and Spam folder).`,
        );
      } catch (err) {
        setError(mapAuthErrorMessage(err));
      } finally {
        setBusy(false);
      }
      return;
    }

    if (mode === 'signup') {
      const validationError = validateSignupInput({
        fullName,
        email,
        password,
        confirmPassword,
      });
      if (validationError) {
        setError(validationError);
        return;
      }
    } else {
      const validationError = validateLoginInput({ email, password });
      if (validationError) {
        setError(validationError);
        return;
      }
    }

    setBusy(true);
    try {
      if (mode === 'signup') {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        try {
          await updateProfile(cred.user, { displayName: fullName.trim() });
        } catch {
          // Do not block email verification if updating displayName fails.
        }
        setPendingVerifyEmail(cred.user.email || email.trim());
        try {
          auth.languageCode = 'en';
          await sendEmailVerification(cred.user);
          setLastSentAt(
            new Date().toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit',
            }),
          );
          setCooldownSec(30);
          setNotice(
            'Verification email request accepted by Firebase. Check your Inbox, Spam/Junk, and Promotions tabs for noreply@giga-genre-mtpdm.firebaseapp.com.',
          );
          onNotify?.('Verification email sent.');
        } catch (verifyErr) {
          setError(
            `Account created, but Firebase could not send the verification email: ${mapAuthErrorMessage(verifyErr)}`,
          );
        }
      } else {
        const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
        if (needsEmailVerification(cred.user)) {
          setPendingVerifyEmail(cred.user.email || email.trim());
          setNotice(
            'This account is not verified yet. If you did not receive the link earlier, click "Resend Verification Email" below.',
          );
          return;
        }
        onNotify?.('Welcome back!');
        onSuccess();
      }
    } catch (err) {
      setError(mapAuthErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const handleCheckVerified = async () => {
    setError('');
    setNotice('');
    const current = auth.currentUser;
    if (!current) {
      setPendingVerifyEmail(null);
      return;
    }
    setBusy(true);
    try {
      await current.reload();
      await onVerifiedRefresh?.();
      if (auth.currentUser?.emailVerified) {
        setPendingVerifyEmail(null);
        onNotify?.('Email verified! Welcome to your wedding planner.');
        onSuccess();
      } else {
        setError(
          'Your email is still showing as unverified. Click the link in your inbox (check Spam/Junk too), then press this button again.',
        );
      }
    } catch (err) {
      setError(mapAuthErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const handleResendVerification = async () => {
    setError('');
    setNotice('');
    const current = auth.currentUser;
    if (!current) {
      setPendingVerifyEmail(null);
      return;
    }
    setBusy(true);
    try {
      auth.languageCode = 'en';
      await sendEmailVerification(current);
      setLastSentAt(
        new Date().toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      );
      setCooldownSec(30);
      setNotice(
        `Firebase accepted a new verification email for ${current.email || verifyTargetEmail}. Check Inbox, Spam/Junk, and Promotions for noreply@giga-genre-mtpdm.firebaseapp.com.`,
      );
      onNotify?.('Verification email resent.');
    } catch (err) {
      setError(mapAuthErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSignOutFromVerify = async () => {
    setError('');
    setNotice('');
    setBusy(true);
    try {
      await signOut(auth);
      setPendingVerifyEmail(null);
      setPassword('');
      setConfirmPassword('');
      setMode('login');
      onNotify?.('Signed out.');
    } catch (err) {
      setError(mapAuthErrorMessage(err));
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
          {showVerifyScreen ? (
            <div className="space-y-5">
              <div className="w-12 h-12 bg-[#5C1022]/10 border border-[#B88A3B]/40 flex items-center justify-center text-[#5C1022]">
                <MailCheck className="w-6 h-6" />
              </div>

              <div>
                <h2 className="font-display text-3xl font-semibold text-[#241418]">
                  Verify your email address
                </h2>
                <p className="text-sm text-[#665156] mt-2 leading-relaxed">
                  We ask Firebase to send a verification link to{' '}
                  <span className="font-semibold text-[#241418]">{verifyTargetEmail}</span>{' '}
                  from <span className="font-mono text-xs text-[#241418]">noreply@giga-genre-mtpdm.firebaseapp.com</span>.
                  Check your <strong>Inbox, Spam/Junk, and Promotions</strong> tabs, click the link, and press continue below.
                </p>
                {lastSentAt && (
                  <p className="text-xs text-[#665156] mt-2">
                    Last send request accepted at <span className="font-mono">{lastSentAt}</span>.
                  </p>
                )}
              </div>

              {notice && (
                <p
                  role="status"
                  className="text-xs text-[#1E5631] bg-[#1E5631]/8 border border-[#1E5631]/25 px-3.5 py-2.5 leading-relaxed"
                >
                  {notice}
                </p>
              )}

              {error && (
                <p
                  role="alert"
                  className="text-xs text-[#A61C2E] bg-[#A61C2E]/8 border border-[#A61C2E]/30 px-3.5 py-2.5 leading-relaxed"
                >
                  {error}
                </p>
              )}

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleCheckVerified}
                  className="w-full py-2.5 px-4 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {busy ? 'Checking status...' : "I've Verified My Email — Continue"}
                </button>

                <button
                  type="button"
                  disabled={busy || cooldownSec > 0}
                  onClick={handleResendVerification}
                  className="w-full py-2.5 px-4 border border-[#D9CBB5] bg-[#FAF7F2] text-[#241418] text-sm font-medium hover:bg-[#F2ECE1] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  {cooldownSec > 0
                    ? `Resend Email in ${cooldownSec}s`
                    : 'Resend Verification Email'}
                </button>

                <button
                  type="button"
                  disabled={busy}
                  onClick={handleSignOutFromVerify}
                  className="w-full py-2 px-4 text-xs font-medium text-[#A61C2E] hover:underline flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Log Out / Use Another Email
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex border-b border-[#E5DAC9] mb-6" role="tablist" aria-label="Authentication mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login' || mode === 'reset'}
                  onClick={() => {
                    setMode('login');
                    setError('');
                    setNotice('');
                  }}
                  className={`pb-3 px-4 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                    mode === 'login' || mode === 'reset'
                      ? 'border-[#5C1022] text-[#5C1022]'
                      : 'border-transparent text-[#665156] hover:text-[#241418]'
                  }`}
                >
                  Log In
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signup'}
                  onClick={() => {
                    setMode('signup');
                    setError('');
                    setNotice('');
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

              {mode !== 'reset' && (
                <>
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
                </>
              )}

              <form onSubmit={handleEmailSubmit} noValidate className="space-y-4">
                {mode === 'reset' && (
                  <p className="text-sm text-[#665156] leading-relaxed">
                    Enter your registered email address and we will send you a password reset link.
                  </p>
                )}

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

                {mode !== 'reset' && (
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="auth-password" className="block text-xs font-medium text-[#665156]">
                        Password
                      </label>
                      {mode === 'login' && (
                        <button
                          type="button"
                          onClick={() => {
                            setMode('reset');
                            setError('');
                            setNotice('');
                          }}
                          className="text-xs text-[#5C1022] hover:underline cursor-pointer"
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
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
                )}

                {mode === 'signup' && (
                  <div>
                    <label htmlFor="auth-confirm-password" className="block text-xs font-medium text-[#665156] mb-1.5">
                      Confirm Password
                    </label>
                    <input
                      id="auth-confirm-password"
                      type="password"
                      required
                      minLength={6}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your password"
                      className="w-full px-3.5 py-2.5 border border-[#E5DAC9] bg-[#FAF7F2]/50 text-sm focus:border-[#5C1022] focus:outline-none"
                    />
                    <p className="text-[11px] text-[#665156] mt-1.5">
                      We will send a verification link to this email right after signup.
                    </p>
                  </div>
                )}

                {notice && (
                  <p
                    role="status"
                    className="text-xs text-[#1E5631] bg-[#1E5631]/8 border border-[#1E5631]/25 px-3.5 py-2.5 leading-relaxed"
                  >
                    {notice}
                  </p>
                )}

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
                  {busy
                    ? 'Please wait...'
                    : mode === 'reset'
                      ? 'Send Password Reset Link'
                      : mode === 'login'
                        ? 'Log In'
                        : 'Create Account & Send Verification'}
                </button>

                {mode === 'reset' && (
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setError('');
                      setNotice('');
                    }}
                    className="w-full py-2 text-xs text-[#5C1022] hover:underline cursor-pointer"
                  >
                    Back to Log In
                  </button>
                )}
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
            </>
          )}
        </div>
      </div>
    </main>
  );
};
