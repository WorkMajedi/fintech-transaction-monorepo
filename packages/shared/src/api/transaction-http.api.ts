/**
 * Real HTTP API Client for Transactions
 * این با FETCH واقعی کار میکنه - ببین Network Tab!
 */

import {
  Transaction,
  TransactionFormData,
  TransactionFilters,
  TransactionSortOptions,
  PaginationOptions,
  PaginatedResponse,
  ApiResponse,
  TransactionAnalytics,
} from '../types';

const API_BASE_URL = typeof window !== 'undefined' ? '' : 'http://localhost:3000';

/**
 * Fetches transactions with REAL HTTP REQUEST
 * این یک fetch واقعی است - ببین توی Network Tab!
 */
export const fetchTransactionsHTTP = async (
  filters: TransactionFilters = {},
  sortOptions: TransactionSortOptions = { field: 'date', order: 'desc' },
  pagination: PaginationOptions = { page: 1, pageSize: 10 }
): Promise<ApiResponse<PaginatedResponse<Transaction>>> => {
  // Build query parameters
  const params = new URLSearchParams();
  params.append('page', pagination.page.toString());
  params.append('pageSize', pagination.pageSize.toString());
  params.append('sortField', sortOptions.field);
  params.append('sortOrder', sortOptions.order);

  if (filters.type) params.append('type', filters.type);
  if (filters.status) params.append('status', filters.status);
  if (filters.dateFrom) params.append('dateFrom', filters.dateFrom);
  if (filters.dateTo) params.append('dateTo', filters.dateTo);
  if (filters.minAmount) params.append('minAmount', filters.minAmount.toString());
  if (filters.maxAmount) params.append('maxAmount', filters.maxAmount.toString());

  const url = `${API_BASE_URL}/api/transactions?${params.toString()}`;

  console.log('🌐 [HTTP REQUEST] Fetching:', url);
  console.log('   ⏱️ Timestamp:', new Date().toISOString());

  try {
    // REAL HTTP REQUEST با fetch!
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      // برای دیدن request توی Network Tab
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('✅ [HTTP RESPONSE] Success:', {
      items: data.data.length,
      page: data.pagination.page,
      totalPages: data.pagination.totalPages,
    });

    return {
      success: true,
      data: {
        data: data.data,
        pagination: data.pagination,
      },
      message: data.message,
    };
  } catch (error) {
    console.error('❌ [HTTP ERROR]:', error);
    throw new Error('Failed to fetch transactions via HTTP');
  }
};

/**
 * Creates a new transaction with REAL HTTP POST REQUEST
 */
export const createTransactionHTTP = async (
  formData: TransactionFormData
): Promise<ApiResponse<Transaction>> => {
  const url = `${API_BASE_URL}/api/transactions`;

  console.log('📝 [HTTP POST] Creating transaction:', url);
  console.log('   📄 Data:', formData);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
      cache: 'no-store',
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to create transaction');
    }

    const data = await response.json();
    console.log('✅ [HTTP POST] Transaction created:', data.data.id);

    return data;
  } catch (error) {
    console.error('❌ [HTTP POST ERROR]:', error);
    throw error;
  }
};

/**
 * Fetches analytics with REAL HTTP GET REQUEST
 */
export const fetchAnalyticsHTTP = async (): Promise<ApiResponse<TransactionAnalytics>> => {
  const url = `${API_BASE_URL}/api/analytics`;

  console.log('📊 [HTTP GET] Fetching analytics:', url);

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('✅ [HTTP GET] Analytics fetched:', {
      balance: data.data.balance,
      deposits: data.data.totalDeposits,
      withdrawals: data.data.totalWithdrawals,
      count: data.data.transactionCount,
    });

    return data;
  } catch (error) {
    console.error('❌ [HTTP GET ERROR]:', error);
    throw new Error('Failed to fetch analytics via HTTP');
  }
};
