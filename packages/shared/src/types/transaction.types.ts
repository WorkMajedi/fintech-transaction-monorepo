/**
 * Core Types for Transaction Domain
 * Following Domain-Driven Design principles
 */

export type TransactionType = 'deposit' | 'withdrawal';

export type TransactionStatus = 'pending' | 'completed' | 'failed' | 'cancelled';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  date: string; // ISO 8601 format
  status: TransactionStatus;
  category?: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface TransactionFormData {
  type: TransactionType;
  amount: number;
  description: string;
  category?: string;
}

export interface TransactionFilters {
  type?: TransactionType;
  dateFrom?: string;
  dateTo?: string;
  minAmount?: number;
  maxAmount?: number;
  status?: TransactionStatus;
}

export type TransactionSortField = 'date' | 'amount' | 'type';
export type SortOrder = 'asc' | 'desc';

export interface TransactionSortOptions {
  field: TransactionSortField;
  order: SortOrder;
}

export interface PaginationOptions {
  page: number;
  pageSize: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface TransactionAnalytics {
  totalDeposits: number;
  totalWithdrawals: number;
  balance: number;
  transactionCount: number;
  averageTransaction: number;
}
