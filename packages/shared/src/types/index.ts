/**
 * Centralized Type Exports
 * Single source of truth for all shared types
 */

export * from './transaction.types';
export * from './auth.types';

// Common utility types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  code: string;
  statusCode: number;
}

