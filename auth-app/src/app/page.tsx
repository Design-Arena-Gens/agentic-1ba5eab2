'use client';

import { useState } from 'react';
import { signOut } from 'firebase/auth';

import AuthCard from '@/components/AuthCard';
import { useAuth } from '@/context/AuthContext';
import { getFirebaseAuth } from '@/lib/firebase';

import styles from './page.module.css';

export default function HomePage() {
  const { user, loading, error } = useAuth();
  const [busy, setBusy] = useState(false);

  const handleSignOut = async () => {
    setBusy(true);
    try {
      await signOut(getFirebaseAuth());
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <section className={styles.copy}>
          <span className={styles.eyebrow}>Step-by-step guide</span>
          <h1 className={styles.heading}>Build a Firebase email authentication flow</h1>
          <p className={styles.lead}>
            Learn the core building blocks for secure sign up, sign in, and sign out using
            Firebase Authentication, modern form validation, and a polished user experience.
          </p>

          <div className={styles.steps}>
            <h2>Follow these steps</h2>
            <ol>
              <li>Duplicate <code>.env.local.example</code> as <code>.env.local</code> and paste your Firebase web credentials.</li>
              <li>Run <code>npm install</code> followed by <code>npm run dev</code> to start the local server.</li>
              <li>Create a Firebase project and enable Email/Password in Authentication → Sign-in method.</li>
              <li>Use the Sign Up tab to create a user, then try signing out and signing back in.</li>
              <li>Deploy to Vercel when you&apos;re ready to share your app with the world.</li>
            </ol>
          </div>
        </section>

        <section className={styles.panel}>
          {error ? (
            <div className={styles.sessionCard}>
              <h2>Configuration needed</h2>
              <p>{error}</p>
            </div>
          ) : loading ? (
            <p className={styles.status}>Checking your session…</p>
          ) : user ? (
            <div className={styles.sessionCard}>
              <h2>Signed in 🎉</h2>
              <p>You&apos;re logged in as {user.email}</p>
              <button
                type="button"
                onClick={handleSignOut}
                className={styles.signOutButton}
                disabled={busy}
              >
                {busy ? 'Signing out…' : 'Sign Out'}
              </button>
            </div>
          ) : (
            <AuthCard />
          )}
        </section>
      </div>
    </main>
  );
}
