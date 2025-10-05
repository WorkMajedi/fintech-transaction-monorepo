/**
 * Authentication Store (Zustand)
 * Manages global authentication state with SSR-compatible persistence
 */

import { create } from 'zustand';
import { AuthState, User, AuthTokens, LoginCredentials } from '../types';
import { loginUser, logoutUser, fetchUserProfile } from '../api';
import { STORAGE_KEYS } from '../utils/storage';
import { getCookie, setCookie, removeCookie } from '../utils/cookies';

interface AuthActions {
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  setTokens: (tokens: AuthTokens) => void;
  clearError: () => void;
  restoreSession: () => void;
  isHydrated: boolean;
  setHydrated: (hydrated: boolean) => void;
}

type AuthStore = AuthState & AuthActions;

/**
 * Restore auth state from cookies (SSR-compatible)
 * Cookies work on both server and client
 */
const getInitialAuthState = (): Pick<AuthState, 'user' | 'tokens' | 'isAuthenticated'> => {
  if (typeof window === 'undefined') {
    return { user: null, tokens: null, isAuthenticated: false };
  }

  try {
    // Get data from cookies (SSR-compatible)
    const storedToken = getCookie(STORAGE_KEYS.AUTH_TOKEN);
    const storedUserJson = getCookie(STORAGE_KEYS.USER_DATA);

    if (storedToken && storedUserJson) {
      const user: User = JSON.parse(storedUserJson);
      const tokens: AuthTokens = {
        accessToken: storedToken,
        refreshToken: getCookie(STORAGE_KEYS.REFRESH_TOKEN) || '',
      };

      return { user, tokens, isAuthenticated: true };
    }
  } catch (error) {
    console.error('Failed to restore session:', error);
  }

  return { user: null, tokens: null, isAuthenticated: false };
};

/**
 * Zustand store for authentication
 * SSR-compatible with cookie-based persistence
 */
export const useAuthStore = create<AuthStore>((set, get) => {
  return {
    // Initial state - will be hydrated on client
    user: null,
    tokens: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
    isHydrated: false,

    // Hydration flag
    setHydrated: (hydrated: boolean) => set({ isHydrated: hydrated }),

    // Actions
    login: async (credentials: LoginCredentials) => {
      set({ isLoading: true, error: null });

      try {
        const response = await loginUser(credentials);
        const { user, tokens } = response.data;

        // Store in cookies (SSR-compatible) with 7 days expiry
        setCookie(STORAGE_KEYS.AUTH_TOKEN, tokens.accessToken, {
          expires: 7,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
        });

        setCookie(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken, {
          expires: 7,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
        });

        setCookie(STORAGE_KEYS.USER_DATA, JSON.stringify(user), {
          expires: 7,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
        });

        set({
          user,
          tokens,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Login failed';
        set({
          isLoading: false,
          error: errorMessage,
          isAuthenticated: false,
        });
        throw error;
      }
    },

    logout: async () => {
      set({ isLoading: true });

      try {
        await logoutUser();

        // Clear cookies
        removeCookie(STORAGE_KEYS.AUTH_TOKEN);
        removeCookie(STORAGE_KEYS.REFRESH_TOKEN);
        removeCookie(STORAGE_KEYS.USER_DATA);

        set({
          user: null,
          tokens: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });
      } catch (error) {
        set({ isLoading: false });
        throw error;
      }
    },

    refreshUser: async () => {
      set({ isLoading: true });

      try {
        const response = await fetchUserProfile();
        set({
          user: response.data,
          isLoading: false,
        });
      } catch (error) {
        set({ isLoading: false });
        throw error;
      }
    },

    setTokens: (tokens: AuthTokens) => {
      set({ tokens });
    },

    clearError: () => {
      set({ error: null });
    },

    restoreSession: () => {
      const restored = getInitialAuthState();
      set(restored);
    },
  };
});

/**
 * Selector hooks for performance optimization
 */
export const useAuth = () => useAuthStore((state) => state);
export const useUser = () => useAuthStore((state) => state.user);
export const useIsAuthenticated = () => useAuthStore((state) => state.isAuthenticated);
