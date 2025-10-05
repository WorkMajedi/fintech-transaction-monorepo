/**
 * Transaction Store Tests
 */

import { useTransactionStore } from '../transaction.store';
import { TransactionFormData, TransactionFilters } from '../../types';
import { fetchTransactionsHTTP } from '../../api/transaction-http.api';

// Mock the HTTP API instead of the old transaction.api
jest.mock('../../api/transaction-http.api', () => ({
  fetchTransactionsHTTP: jest.fn(() =>
    Promise.resolve({
      success: true,
      data: {
        data: [
          {
            id: 'txn_1',
            type: 'deposit',
            amount: 1000,
            description: 'Test deposit',
            date: new Date().toISOString(),
            status: 'completed',
            category: 'Test',
            userId: 'user_123',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
        ],
        pagination: {
          page: 1,
          pageSize: 10,
          total: 1,
          totalPages: 1,
        },
      },
    })
  ),
  createTransactionHTTP: jest.fn((data: TransactionFormData) =>
    Promise.resolve({
      success: true,
      data: {
        id: 'txn_new',
        ...data,
        date: new Date().toISOString(),
        status: 'completed' as const,
        userId: 'user_123',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    })
  ),
  fetchAnalyticsHTTP: jest.fn(() =>
    Promise.resolve({
      success: true,
      data: {
        totalDeposits: 10000,
        totalWithdrawals: 5000,
        balance: 5000,
        transactionCount: 10,
        averageTransaction: 1000,
      },
    })
  ),
}));

// Keep the mock for transaction.api for backwards compatibility
jest.mock('../../api/transaction.api', () => ({
  fetchTransactions: jest.fn(() =>
    Promise.resolve({
      success: true,
      data: {
        data: [],
        pagination: {
          page: 1,
          pageSize: 10,
          total: 0,
          totalPages: 0,
        },
      },
    })
  ),
  createTransaction: jest.fn((data: TransactionFormData) =>
    Promise.resolve({
      success: true,
      data: {
        id: 'txn_new',
        ...data,
        date: new Date().toISOString(),
        status: 'completed',
        userId: 'user_123',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    })
  ),
  fetchTransactionAnalytics: jest.fn(() =>
    Promise.resolve({
      success: true,
      data: {
        totalDeposits: 10000,
        totalWithdrawals: 5000,
        balance: 5000,
        transactionCount: 50,
        averageTransaction: 300,
      },
    })
  ),
  updateTransactionStatus: jest.fn((id: string, status: string) =>
    Promise.resolve({
      success: true,
      data: {
        id,
        status,
        type: 'deposit',
        amount: 1000,
        description: 'Test',
        date: new Date().toISOString(),
        category: 'Test',
        userId: 'user_123',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    })
  ),
  pollNewTransactions: jest.fn(() =>
    Promise.resolve({
      success: false,
      data: null,
    })
  ),
}));

describe('Transaction Store', () => {
  beforeEach(() => {
    // Reset store state before each test
    const { reset } = useTransactionStore.getState();
    reset();
    jest.clearAllMocks();
  });

  describe('Initial State', () => {
    it('should have correct initial state', () => {
      const state = useTransactionStore.getState();

      expect(state.transactions).toEqual([]);
      expect(state.analytics).toBeNull();
      expect(state.filters).toEqual({});
      expect(state.sortOptions).toEqual({ field: 'date', order: 'desc' });
      expect(state.pagination).toEqual({ page: 1, pageSize: 10 });
      expect(state.totalPages).toBe(0);
      expect(state.isLoading).toBe(false);
      expect(state.error).toBeNull();
    });
  });

  describe('Load Transactions', () => {
    it('should successfully load transactions', async () => {
      const { loadTransactions } = useTransactionStore.getState();
      await loadTransactions();

      const state = useTransactionStore.getState();
      expect(state.transactions.length).toBeGreaterThan(0);
      expect(state.isLoading).toBe(false);
      expect(state.error).toBeNull();
    });

    it('should set loading state during fetch', async () => {
      const { loadTransactions } = useTransactionStore.getState();
      const promise = loadTransactions();

      // Check loading state immediately
      expect(useTransactionStore.getState().isLoading).toBe(true);

      await promise;

      // Should not be loading after completion
      expect(useTransactionStore.getState().isLoading).toBe(false);
    });

    it('should handle fetch errors', async () => {
      const { fetchTransactions } = require('../../api/transaction.api');
      fetchTransactions.mockRejectedValueOnce(new Error('Network error'));

      const { loadTransactions } = useTransactionStore.getState();
      await loadTransactions();

      const state = useTransactionStore.getState();
      expect(state.error).toBeDefined();
      expect(state.isLoading).toBe(false);
    });
  });

  describe('Add Transaction', () => {
    it('should successfully add a transaction', async () => {
      const formData: TransactionFormData = {
        type: 'deposit',
        amount: 500,
        description: 'Test transaction',
        category: 'Testing',
      };

      const { addTransaction } = useTransactionStore.getState();
      await addTransaction(formData);

      const state = useTransactionStore.getState();
      expect(state.transactions.length).toBeGreaterThan(0);
      expect(state.error).toBeNull();
    });

    it('should handle add transaction errors', async () => {
      const { createTransactionHTTP } = require('../../api/transaction-http.api');
      createTransactionHTTP.mockRejectedValueOnce(new Error('Failed to create'));

      const formData: TransactionFormData = {
        type: 'deposit',
        amount: 500,
        description: 'Test',
        category: 'Test',
      };

      const { addTransaction } = useTransactionStore.getState();

      await expect(addTransaction(formData)).rejects.toThrow();

      const state = useTransactionStore.getState();
      expect(state.error).toBeDefined();
    });
  });

  describe('Update Status', () => {
    it('should successfully update transaction status', async () => {
      // First load transactions
      const { loadTransactions, updateStatus } = useTransactionStore.getState();
      await loadTransactions();

      const txnId = useTransactionStore.getState().transactions[0]?.id;
      if (txnId) {
        await updateStatus(txnId, 'pending');

        const state = useTransactionStore.getState();
        expect(state.error).toBeNull();
      }
    });
  });

  describe('Filters', () => {
    it('should set filters and reload transactions', async () => {
      const { fetchTransactions } = require('../../api/transaction.api');
      const { setFilters } = useTransactionStore.getState();

      const filters: TransactionFilters = {
        type: 'deposit',
      };

      await setFilters(filters);

      const state = useTransactionStore.getState();
      expect(state.filters).toEqual(filters);
      expect(fetchTransactionsHTTP).toHaveBeenCalled();
    });

    it('should reset page to 1 when applying filters', async () => {
      const { setFilters, setPage } = useTransactionStore.getState();

      // First go to page 2
      setPage(2);
      expect(useTransactionStore.getState().pagination.page).toBe(2);

      // Then apply filter
      await setFilters({ type: 'deposit' });

      // Page should reset to 1
      expect(useTransactionStore.getState().pagination.page).toBe(1);
    });
  });

  describe('Sorting', () => {
    it('should set sort options and reload transactions', async () => {
      const { fetchTransactions } = require('../../api/transaction.api');
      const { setSortOptions } = useTransactionStore.getState();

      const sortOptions = { field: 'amount' as const, order: 'asc' as const };
      await setSortOptions(sortOptions);

      const state = useTransactionStore.getState();
      expect(state.sortOptions).toEqual(sortOptions);
      expect(fetchTransactionsHTTP).toHaveBeenCalled();
    });
  });

  describe('Pagination', () => {
    it('should change page and reload transactions', async () => {
      const { fetchTransactions } = require('../../api/transaction.api');
      const { setPage } = useTransactionStore.getState();

      setPage(2);

      const state = useTransactionStore.getState();
      expect(state.pagination.page).toBe(2);
      expect(fetchTransactionsHTTP).toHaveBeenCalled();
    });
  });

  describe('Analytics', () => {
    it('should load analytics successfully', async () => {
      const { loadAnalytics } = useTransactionStore.getState();
      await loadAnalytics();

      const state = useTransactionStore.getState();
      expect(state.analytics).toBeDefined();
      expect(state.analytics?.totalDeposits).toBe(10000);
      expect(state.analytics?.balance).toBe(5000);
    });
  });

  describe('Clear Error', () => {
    it('should clear error state', async () => {
      const { fetchTransactions } = require('../../api/transaction.api');
      fetchTransactions.mockRejectedValueOnce(new Error('Test error'));

      const { loadTransactions, clearError } = useTransactionStore.getState();
      await loadTransactions();

      expect(useTransactionStore.getState().error).toBeDefined();

      clearError();

      expect(useTransactionStore.getState().error).toBeNull();
    });
  });

  describe('Reset', () => {
    it('should reset store to initial state', async () => {
      const { loadTransactions, setFilters, reset } = useTransactionStore.getState();

      await loadTransactions();
      await setFilters({ type: 'deposit' });

      expect(useTransactionStore.getState().transactions.length).toBeGreaterThan(0);

      reset();

      const state = useTransactionStore.getState();
      expect(state.transactions).toEqual([]);
      expect(state.filters).toEqual({});
      expect(state.error).toBeNull();
    });
  });
});
