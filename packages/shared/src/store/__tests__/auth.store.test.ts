/**
 * Auth Store Tests
 */

import { useAuthStore } from '../auth.store';
import { LoginCredentials } from '../../types';

// Mock the API
jest.mock('../../api/auth.api', () => ({
  loginUser: jest.fn((credentials: LoginCredentials) =>
    Promise.resolve({
      success: true,
      data: {
        user: {
          id: 'user_123',
          email: credentials.email,
          name: 'Test User',
          role: 'user',
        },
        tokens: {
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
        },
      },
    })
  ),
  logoutUser: jest.fn(() => Promise.resolve({ success: true })),
  fetchUserProfile: jest.fn(() =>
    Promise.resolve({
      success: true,
      data: {
        id: 'user_123',
        email: 'test@test.com',
        name: 'Test User',
        role: 'user',
      },
    })
  ),
}));

// Mock cookies
jest.mock('../../utils/cookies', () => ({
  getCookie: jest.fn(),
  setCookie: jest.fn(),
  removeCookie: jest.fn(),
}));

describe('Auth Store', () => {
  afterEach(() => {
    // Clean up after each test
    jest.clearAllMocks();
  });

  describe('Initial State', () => {
    it('should have correct initial state', () => {
      const state = useAuthStore.getState();

      expect(state.user).toBeNull();
      expect(state.tokens).toBeNull();
      expect(state.isAuthenticated).toBe(false);
      expect(state.isLoading).toBe(false);
      expect(state.error).toBeNull();
    });
  });

  describe('Login', () => {
    it('should successfully login a user', async () => {
      const credentials: LoginCredentials = {
        email: 'test@test.com',
        password: 'password123',
      };

      const { login } = useAuthStore.getState();
      await login(credentials);

      const state = useAuthStore.getState();
      expect(state.isAuthenticated).toBe(true);
      expect(state.user).toBeDefined();
      expect(state.user?.email).toBe(credentials.email);
      expect(state.tokens).toBeDefined();
      expect(state.error).toBeNull();
    });

    it('should set loading state during login', async () => {
      const credentials: LoginCredentials = {
        email: 'test@test.com',
        password: 'password123',
      };

      const { login } = useAuthStore.getState();
      const loginPromise = login(credentials);

      // Should be loading
      expect(useAuthStore.getState().isLoading).toBe(true);

      await loginPromise;

      // Should not be loading after completion
      expect(useAuthStore.getState().isLoading).toBe(false);
    });

    it('should handle login errors', async () => {
      const { loginUser } = require('../../api/auth.api');
      loginUser.mockRejectedValueOnce(new Error('Invalid credentials'));

      const credentials: LoginCredentials = {
        email: 'wrong@test.com',
        password: 'wrongpassword',
      };

      const { login } = useAuthStore.getState();

      await expect(login(credentials)).rejects.toThrow();

      const state = useAuthStore.getState();
      expect(state.isAuthenticated).toBe(false);
      expect(state.error).toBeDefined();
    });
  });

  describe('Logout', () => {
    it('should successfully logout a user', async () => {
      // First login
      const { login, logout } = useAuthStore.getState();
      await login({ email: 'test@test.com', password: 'password123' });

      // Then logout
      await logout();

      const state = useAuthStore.getState();
      expect(state.isAuthenticated).toBe(false);
      expect(state.user).toBeNull();
      expect(state.tokens).toBeNull();
    });
  });

  describe('Clear Error', () => {
    it('should clear error state', async () => {
      const { loginUser } = require('../../api/auth.api');
      loginUser.mockRejectedValueOnce(new Error('Test error'));

      const { login, clearError } = useAuthStore.getState();

      try {
        await login({ email: 'test@test.com', password: 'wrong' });
      } catch (e) {
        // Expected error
      }

      expect(useAuthStore.getState().error).toBeDefined();

      clearError();

      expect(useAuthStore.getState().error).toBeNull();
    });
  });

  describe('Logout Flow', () => {
    it('should clear all auth data on logout', async () => {
      const { login, logout } = useAuthStore.getState();
      await login({ email: 'test@test.com', password: 'password123' });

      expect(useAuthStore.getState().isAuthenticated).toBe(true);

      await logout();

      const state = useAuthStore.getState();
      expect(state.user).toBeNull();
      expect(state.tokens).toBeNull();
      expect(state.isAuthenticated).toBe(false);
      expect(state.error).toBeNull();
    });
  });
});
