# Firebase Email Auth Starter

A beginner-friendly authentication experience built with Next.js 14, TypeScript, and Firebase Authentication. It walks through signing up, signing in, signing out, and client-side validation so you can master the fundamentals before tackling full apps.

## 1. Prerequisites
- Node.js 18+
- npm (ships with Node)
- A Firebase project (free tier works great)

## 2. Clone & install
```bash
npm install
```

## 3. Configure Firebase credentials
1. In the Firebase console create a project (or reuse an existing one).
2. Head to **Build → Authentication → Sign-in method** and enable **Email/Password**.
3. Navigate to **Project settings → General → Your apps** and register a new **Web app**.
4. Copy the configuration snippet and paste the values into a new `.env.local` file (use `.env.local.example` as the template):
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=...
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
   NEXT_PUBLIC_FIREBASE_APP_ID=...
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
   ```

## 4. Run locally
```bash
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000) and go through the guided steps on screen.

## 5. What you can try
- **Sign Up:** create a brand-new user with strong password validation.
- **Sign In:** return with the same credentials.
- **Sign Out:** end the current session with one tap.
- **Validation:** catch invalid emails, weak passwords, and Firebase errors with friendly messages.

## 6. Project structure
```
src/
├─ app/
│  ├─ page.tsx           // Landing page + sign-in/out surface
│  ├─ layout.tsx         // Global layout wrapping the Firebase provider
│  ├─ globals.css        // Base styling
├─ components/
│  └─ AuthCard.tsx       // Sign in/up card with validation
├─ context/
│  └─ AuthContext.tsx    // React context that exposes the current Firebase user
├─ lib/
│  └─ firebase.ts        // Initializes the Firebase SDK
```

## 7. Recommended next steps
1. Add protected routes that only render when `user` exists.
2. Store additional profile data in Firestore or your own API.
3. Swap in a component library (e.g. Chakra UI, Tailwind) for custom styling.

## 8. Deploy to Vercel
```bash
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-1ba5eab2
```
Make sure your Firebase environment variables are configured in Vercel (`Project → Settings → Environment Variables`).

Happy building!
