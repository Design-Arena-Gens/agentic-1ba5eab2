'use client';

import { useCallback, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';

import styles from './AuthCard.module.css';
import { getFirebaseAuth } from '@/lib/firebase';

const emailPattern = /^(?!.*\s)[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/;
const passwordPattern = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

type Mode = 'sign-in' | 'sign-up';

type FormErrors = {
  email?: string;
  password?: string;
  confirmPassword?: string;
  firebase?: string;
};

const initialForm = {
  email: '',
  password: '',
  confirmPassword: '',
};

export default function AuthCard() {
  const [mode, setMode] = useState<Mode>('sign-in');
  const [formValues, setFormValues] = useState(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const auth = getFirebaseAuth();

  const resetForm = useCallback(() => {
    setFormValues(initialForm);
    setErrors({});
  }, []);

  const switchMode = useCallback(() => {
    setMode((current) => (current === 'sign-in' ? 'sign-up' : 'sign-in'));
    resetForm();
    setSuccessMessage('');
  }, [resetForm]);

  const validate = useCallback(() => {
    const nextErrors: FormErrors = {};

    if (!emailPattern.test(formValues.email)) {
      nextErrors.email = 'Enter a valid email like name@example.com';
    }

    if (!passwordPattern.test(formValues.password)) {
      nextErrors.password = 'Password needs 8+ chars, 1 uppercase letter, and 1 number';
    }

    if (mode === 'sign-up' && formValues.password !== formValues.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords must match';
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }, [formValues, mode]);

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (!validate()) {
        return;
      }

      setBusy(true);
      setErrors({});
      setSuccessMessage('');

      try {
        if (mode === 'sign-up') {
          await createUserWithEmailAndPassword(
            auth,
            formValues.email,
            formValues.password,
          );
          setSuccessMessage('Account created! You are now signed in.');
        } else {
          await signInWithEmailAndPassword(auth, formValues.email, formValues.password);
          setSuccessMessage('Welcome back! You are signed in.');
        }
        resetForm();
      } catch (error) {
        setErrors({ firebase: parseFirebaseError(error) });
      } finally {
        setBusy(false);
      }
    },
    [auth, formValues, mode, resetForm, validate],
  );

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h1>{mode === 'sign-in' ? 'Welcome back' : 'Create your account'}</h1>
        <p>
          {mode === 'sign-in'
            ? 'Sign in with your email and password.'
            : 'Sign up with email/password powered by Firebase Authentication.'}
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={formValues.email}
            onChange={(event) =>
              setFormValues((current) => ({ ...current, email: event.target.value }))
            }
            placeholder="name@example.com"
            autoComplete="email"
            required
          />
          {errors.email && <span className={styles.error}>{errors.email}</span>}
        </div>

        <div className={styles.field}>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={formValues.password}
            onChange={(event) =>
              setFormValues((current) => ({ ...current, password: event.target.value }))
            }
            placeholder="Use a strong password"
            autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'}
            required
          />
          {errors.password && <span className={styles.error}>{errors.password}</span>}
          {mode === 'sign-up' && (
            <div className={styles.requirements}>
              <span>• Minimum of 8 characters</span>
              <span>• Include at least one uppercase letter</span>
              <span>• Include at least one number</span>
            </div>
          )}
        </div>

        {mode === 'sign-up' && (
          <div className={styles.field}>
            <label htmlFor="confirmPassword">Confirm password</label>
            <input
              id="confirmPassword"
              type="password"
              value={formValues.confirmPassword}
              onChange={(event) =>
                setFormValues((current) => ({
                  ...current,
                  confirmPassword: event.target.value,
                }))
              }
              placeholder="Re-type your password"
              autoComplete="new-password"
              required
            />
            {errors.confirmPassword && (
              <span className={styles.error}>{errors.confirmPassword}</span>
            )}
          </div>
        )}

        {errors.firebase && <span className={styles.error}>{errors.firebase}</span>}
        {successMessage && <span className={styles.success}>{successMessage}</span>}

        <button className={styles.button} type="submit" disabled={busy}>
          {busy ? 'Working…' : mode === 'sign-in' ? 'Sign In' : 'Sign Up'}
        </button>
      </form>

      <p className={styles.switcher}>
        {mode === 'sign-in' ? 'Need an account?' : 'Already registered?'}{' '}
        <button type="button" onClick={switchMode}>
          {mode === 'sign-in' ? 'Create one' : 'Sign in instead'}
        </button>
      </p>
    </div>
  );
}

function parseFirebaseError(error: unknown) {
  if (typeof error === 'object' && error && 'code' in error) {
    const code = String((error as { code?: string }).code ?? '');

    switch (code) {
      case 'auth/email-already-in-use':
        return 'That email is already linked to an account.';
      case 'auth/invalid-credential':
      case 'auth/invalid-email':
      case 'auth/wrong-password':
        return 'Invalid email/password combination.';
      case 'auth/user-not-found':
        return 'We could not find an account for that email.';
      case 'auth/too-many-requests':
        return 'Too many attempts — try again later.';
      default:
        return 'Something went wrong. Please try again.';
    }
  }

  return 'Something went wrong. Please try again.';
}
