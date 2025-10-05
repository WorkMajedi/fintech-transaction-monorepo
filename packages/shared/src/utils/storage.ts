/**
 * Storage Keys
 * Centralized storage keys for type safety
 */

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_DATA: 'user_data',
  TRANSACTIONS_CACHE: 'transactions_cache',
  THEME_PREFERENCE: 'theme_preference',
} as const;
