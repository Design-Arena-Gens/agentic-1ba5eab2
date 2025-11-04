'use client';

import { onAuthStateChanged, type Unsubscribe, User } from 'firebase/auth';
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';

import { getFirebaseAuth } from '@/lib/firebase';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

type AuthAction =
  | { type: 'AUTH_READY'; user: User | null }
  | { type: 'AUTH_ERROR'; message: string };

const initialState: AuthState = {
  user: null,
  loading: true,
  error: null,
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'AUTH_READY':
      return {
        user: action.user,
        loading: false,
        error: null,
      };
    case 'AUTH_ERROR':
      return {
        user: null,
        loading: false,
        error: action.message,
      };
    default:
      return state;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    let unsubscribe: Unsubscribe | undefined;

    try {
      const auth = getFirebaseAuth();
      unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        dispatch({ type: 'AUTH_READY', user: firebaseUser });
      });
    } catch (error) {
      dispatch({
        type: 'AUTH_ERROR',
        message: error instanceof Error ? error.message : 'Unable to initialise Firebase.',
      });
    }

    return () => {
      unsubscribe?.();
    };
  }, []);

  const value = useMemo(() => state, [state]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
