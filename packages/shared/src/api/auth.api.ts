/**
 * Authentication API Layer
 * Simulates JWT-based authentication
 */

import { User, AuthTokens, LoginCredentials, ApiResponse } from '../types';
import { MOCK_USER, generateMockTokens } from './mock-data';

const delay = (ms: number = 500): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Mock login - validates credentials and returns tokens
 * Supports both demo user and registered users
 */
export const loginUser = async (
  credentials: LoginCredentials
): Promise<ApiResponse<{ user: User; tokens: AuthTokens }>> => {
  await delay(800);

  // Check for demo user
  if (credentials.email === 'demo@fintech.app' && credentials.password === 'password123') {
    const tokens = generateMockTokens();
    return {
      success: true,
      data: {
        user: MOCK_USER,
        tokens,
      },
      message: 'Login successful',
    };
  }

  // Check for registered users in localStorage
  if (typeof window !== 'undefined') {
    const registeredUser = localStorage.getItem('registered_user');
    if (registeredUser) {
      try {
        const user: User = JSON.parse(registeredUser);
        // For demo, accept any password for registered users
        if (user.email === credentials.email) {
          const tokens = generateMockTokens();
          return {
            success: true,
            data: {
              user,
              tokens,
            },
            message: 'Login successful',
          };
        }
      } catch (error) {
        console.error('Failed to parse registered user:', error);
      }
    }
  }

  throw new Error('Invalid email or password');
};

/**
 * Mock logout - invalidates tokens
 */
export const logoutUser = async (): Promise<ApiResponse<null>> => {
  await delay(200);

  return {
    success: true,
    data: null,
    message: 'Logout successful',
  };
};

/**
 * Mock token refresh
 */
export const refreshAccessToken = async (
  refreshToken: string
): Promise<ApiResponse<AuthTokens>> => {
  await delay(300);

  if (!refreshToken) {
    throw new Error('No refresh token provided');
  }

  const tokens = generateMockTokens();

  return {
    success: true,
    data: tokens,
    message: 'Token refreshed successfully',
  };
};

/**
 * Mock user profile fetch
 */
export const fetchUserProfile = async (): Promise<ApiResponse<User>> => {
  await delay(200);

  return {
    success: true,
    data: MOCK_USER,
  };
};

/**
 * Validates JWT token format and expiration
 */
export const validateToken = async (token: string): Promise<boolean> => {
  await delay(100);

  try {
    const parts = token.split('.');
    if (parts.length !== 3) return false;

    const payload = JSON.parse(atob(parts[1]));
    const isExpired = payload.exp < Date.now();

    return !isExpired;
  } catch {
    return false;
  }
};
