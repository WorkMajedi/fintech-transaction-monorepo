/**
 * Validation Utilities using Yup
 */

import * as yup from 'yup';
import { TransactionFormData } from '../types';

/**
 * Transaction Form Validation Schema
 * Implements business rules for transaction creation
 */
export const transactionValidationSchema = yup.object<TransactionFormData>().shape({
  type: yup
    .string()
    .oneOf(['deposit', 'withdrawal'], 'Type must be either deposit or withdrawal')
    .required('Transaction type is required'),
  amount: yup
    .number()
    .positive('Amount must be positive')
    .max(1000000, 'Amount cannot exceed 1,000,000')
    .required('Amount is required')
    .typeError('Amount must be a valid number'),
  description: yup
    .string()
    .min(3, 'Description must be at least 3 characters')
    .max(200, 'Description cannot exceed 200 characters')
    .required('Description is required')
    .trim(),
  category: yup
    .string()
    .min(2, 'Category must be at least 2 characters')
    .max(50, 'Category cannot exceed 50 characters')
    .optional()
    .trim(),
});

/**
 * Login Validation Schema
 */
export const loginValidationSchema = yup.object().shape({
  email: yup
    .string()
    .email('Please enter a valid email address')
    .required('Email is required')
    .trim()
    .lowercase(),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

/**
 * Register Validation Schema
 */
export const registerValidationSchema = yup.object().shape({
  name: yup
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name cannot exceed 100 characters')
    .required('Name is required')
    .trim(),
  email: yup
    .string()
    .email('Please enter a valid email address')
    .required('Email is required')
    .trim()
    .lowercase(),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
});

// Export with shorter names for tests
export const transactionSchema = transactionValidationSchema;
export const loginSchema = loginValidationSchema;
export const registerSchema = registerValidationSchema;

/**
 * Email validation helper
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Password strength validator
 */
export const validatePasswordStrength = (
  password: string
): { isStrong: boolean; feedback: string[] } => {
  const feedback: string[] = [];
  let isStrong = true;

  if (password.length < 8) {
    feedback.push('Use at least 8 characters');
    isStrong = false;
  }
  if (!/[A-Z]/.test(password)) {
    feedback.push('Include uppercase letter');
    isStrong = false;
  }
  if (!/[a-z]/.test(password)) {
    feedback.push('Include lowercase letter');
    isStrong = false;
  }
  if (!/[0-9]/.test(password)) {
    feedback.push('Include number');
    isStrong = false;
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    feedback.push('Include special character');
    isStrong = false;
  }

  return { isStrong, feedback };
};
