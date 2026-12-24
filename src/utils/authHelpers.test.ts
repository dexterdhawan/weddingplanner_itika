import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isPasswordUser,
  isValidEmailFormat,
  mapAuthErrorMessage,
  needsEmailVerification,
  validateLoginInput,
  validateSignupInput,
} from './authHelpers';

test('needsEmailVerification checks password provider and emailVerified flag', () => {
  assert.equal(needsEmailVerification(null), false);
  assert.equal(
    needsEmailVerification({
      emailVerified: false,
      providerData: [{ providerId: 'google.com' }],
    }),
    false,
  );
  assert.equal(
    needsEmailVerification({
      emailVerified: false,
      providerData: [{ providerId: 'password' }],
    }),
    true,
  );
  assert.equal(
    needsEmailVerification({
      emailVerified: true,
      providerData: [{ providerId: 'password' }],
    }),
    false,
  );
  assert.equal(
    isPasswordUser({
      providerData: [{ providerId: 'google.com' }, { providerId: 'password' }],
    }),
    true,
  );
});

test('validateSignupInput enforces name, email, password length, and confirmation', () => {
  assert.match(
    validateSignupInput({
      fullName: 'A',
      email: 'priya@example.com',
      password: 'password123',
      confirmPassword: 'password123',
    }) || '',
    /full name/i,
  );
  assert.match(
    validateSignupInput({
      fullName: 'Priya Thakur',
      email: 'bad-email',
      password: 'password123',
      confirmPassword: 'password123',
    }) || '',
    /valid email/i,
  );
  assert.match(
    validateSignupInput({
      fullName: 'Priya Thakur',
      email: 'priya@example.com',
      password: '123',
      confirmPassword: '123',
    }) || '',
    /6 characters/i,
  );
  assert.match(
    validateSignupInput({
      fullName: 'Priya Thakur',
      email: 'priya@example.com',
      password: 'password123',
      confirmPassword: 'password456',
    }) || '',
    /do not match/i,
  );
  assert.equal(
    validateSignupInput({
      fullName: 'Priya Thakur',
      email: 'priya@example.com',
      password: 'password123',
      confirmPassword: 'password123',
    }),
    null,
  );
});

test('isValidEmailFormat and validateLoginInput work cleanly', () => {
  assert.equal(isValidEmailFormat('user@domain.com'), true);
  assert.equal(isValidEmailFormat('user@domain'), false);
  assert.equal(isValidEmailFormat(''), false);
  assert.equal(
    validateLoginInput({ email: 'user@domain.com', password: 'secret' }),
    null,
  );
  assert.match(
    validateLoginInput({ email: 'user@domain', password: 'secret' }) || '',
    /valid email/i,
  );
});

test('mapAuthErrorMessage translates key Firebase Auth codes', () => {
  assert.match(
    mapAuthErrorMessage({ code: 'auth/operation-not-allowed' }),
    /Firebase Console/i,
  );
  assert.match(
    mapAuthErrorMessage({ code: 'auth/email-already-in-use' }),
    /already exists/i,
  );
  assert.match(
    mapAuthErrorMessage({ code: 'auth/too-many-requests' }),
    /wait a minute/i,
  );
  assert.match(
    mapAuthErrorMessage({ code: 'auth/unauthorized-domain' }),
    /Authorized domains/i,
  );
  assert.match(
    mapAuthErrorMessage(Object.assign(new Error('Something failed'), { code: 'auth/internal-error' })),
    /auth\/internal-error/i,
  );
});
