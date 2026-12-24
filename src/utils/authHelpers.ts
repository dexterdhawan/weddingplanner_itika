export interface MinimalAuthUser {
  emailVerified?: boolean | null;
  providerData?: Array<{ providerId?: string | null }> | null;
}

export function isPasswordUser(user: MinimalAuthUser | null | undefined): boolean {
  if (!user || !Array.isArray(user.providerData)) return false;
  return user.providerData.some((provider) => provider?.providerId === 'password');
}

export function needsEmailVerification(user: MinimalAuthUser | null | undefined): boolean {
  if (!user) return false;
  if (user.emailVerified) return false;
  return isPasswordUser(user);
}

export function isValidEmailFormat(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 160) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateSignupInput(input: {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}): string | null {
  if (input.fullName.trim().length < 2) {
    return 'Please enter your full name (at least 2 characters).';
  }
  if (!isValidEmailFormat(input.email)) {
    return 'Please enter a valid email address.';
  }
  if (input.password.length < 6) {
    return 'Password must be at least 6 characters.';
  }
  if (input.password !== input.confirmPassword) {
    return 'Passwords do not match. Please re-enter the same password.';
  }
  return null;
}

export function validateLoginInput(input: { email: string; password: string }): string | null {
  if (!isValidEmailFormat(input.email)) {
    return 'Please enter a valid email address.';
  }
  if (input.password.length < 6) {
    return 'Password must be at least 6 characters.';
  }
  return null;
}

export function mapAuthErrorMessage(err: unknown): string {
  const code = (err as { code?: string })?.code || '';
  if (code === 'auth/operation-not-allowed') {
    return 'Email/Password sign-in is not yet enabled in Firebase Console. Open Firebase Console → Authentication → Sign-in method → Email/Password and turn it on, or use "Continue with Google".';
  }
  if (code === 'auth/invalid-email') {
    return 'Please enter a valid email address.';
  }
  if (
    code === 'auth/invalid-credential' ||
    code === 'auth/wrong-password' ||
    code === 'auth/user-not-found'
  ) {
    return 'Incorrect email or password. Please check your details and try again.';
  }
  if (code === 'auth/email-already-in-use') {
    return 'An account with this email already exists. Switch to Log In instead.';
  }
  if (code === 'auth/weak-password') {
    return 'Please choose a stronger password (at least 6 characters).';
  }
  if (code === 'auth/unauthorized-domain') {
    return 'This app domain is not yet authorized in Firebase Console. Open Firebase Console → Authentication → Settings → Authorized domains and add your current app URL.';
  }
  if (code === 'auth/missing-continue-uri' || code === 'auth/invalid-continue-uri') {
    return 'The verification link URL is not configured properly in Firebase Authentication settings.';
  }
  if (code === 'auth/quota-exceeded') {
    return 'Firebase email quota has been reached temporarily. Please wait and try again later.';
  }
  if (code === 'auth/too-many-requests') {
    return 'Too many attempts. Please wait a minute before trying again.';
  }
  if (code === 'auth/network-request-failed') {
    return 'Network error. Check your internet connection and try again.';
  }
  if (code === 'auth/popup-closed-by-user') {
    return 'Sign-in window was closed before completing login.';
  }
  if (code === 'auth/popup-blocked') {
    return 'Pop-up was blocked by your browser. Please allow pop-ups or use Email & Password.';
  }
  if (code) {
    return err instanceof Error
      ? `${err.message} (${code})`
      : `Authentication error (${code}).`;
  }
  return err instanceof Error ? err.message : 'Unable to complete authentication right now.';
}
