/**
 * Transaction HTTP API Tests
 */

import {
  fetchTransactionsHTTP,
  createTransactionHTTP,
  fetchAnalyticsHTTP,
} from '../transaction-http.api';

// Mock fetch
global.fetch = jest.fn();

describe('Transaction HTTP API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('fetchTransactionsHTTP', () => {
    it('should fetch transactions successfully', async () => {
      const mockResponse = {
        success: true,
        data: [
          {
            id: 'txn_1',
            type: 'deposit',
            amount: 1000,
            description: 'Test',
            date: new Date().toISOString(),
            status: 'completed',
            category: 'salary',
            userId: 'user_1',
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
        message: 'Success',
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await fetchTransactionsHTTP(
        {},
        { field: 'date', order: 'desc' },
        { page: 1, pageSize: 10 }
      );

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/api/transactions'),
        expect.objectContaining({
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
          cache: 'no-store',
        })
      );

      expect(result.success).toBe(true);
      expect(result.data.data).toHaveLength(1);
      expect(result.data.pagination.page).toBe(1);
    });

    it('should build query params correctly with filters', async () => {
      const mockResponse = {
        success: true,
        data: [],
        pagination: { page: 1, pageSize: 10, total: 0, totalPages: 0 },
        message: 'Success',
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      await fetchTransactionsHTTP(
        {
          type: 'deposit',
          status: 'completed',
          dateFrom: '2025-01-01',
          dateTo: '2025-12-31',
          minAmount: 100,
          maxAmount: 1000,
        },
        { field: 'amount', order: 'asc' },
        { page: 2, pageSize: 20 }
      );

      const callArgs = (global.fetch as jest.Mock).mock.calls[0][0];

      expect(callArgs).toContain('page=2');
      expect(callArgs).toContain('pageSize=20');
      expect(callArgs).toContain('sortField=amount');
      expect(callArgs).toContain('sortOrder=asc');
      expect(callArgs).toContain('type=deposit');
      expect(callArgs).toContain('status=completed');
      expect(callArgs).toContain('dateFrom=2025-01-01');
      expect(callArgs).toContain('dateTo=2025-12-31');
      expect(callArgs).toContain('minAmount=100');
      expect(callArgs).toContain('maxAmount=1000');
    });

    it('should handle HTTP errors', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 500,
      });

      await expect(
        fetchTransactionsHTTP({}, { field: 'date', order: 'desc' }, { page: 1, pageSize: 10 })
      ).rejects.toThrow('Failed to fetch transactions via HTTP');
    });

    it('should handle network errors', async () => {
      (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      await expect(
        fetchTransactionsHTTP({}, { field: 'date', order: 'desc' }, { page: 1, pageSize: 10 })
      ).rejects.toThrow('Failed to fetch transactions via HTTP');
    });

    it('should log request and response', async () => {
      const consoleSpy = jest.spyOn(console, 'log');

      const mockResponse = {
        success: true,
        data: [],
        pagination: { page: 1, pageSize: 10, total: 0, totalPages: 0 },
        message: 'Success',
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      await fetchTransactionsHTTP({}, { field: 'date', order: 'desc' }, { page: 1, pageSize: 10 });

      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('[HTTP REQUEST] Fetching:'),
        expect.any(String)
      );

      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('[HTTP RESPONSE] Success:'),
        expect.any(Object)
      );

      consoleSpy.mockRestore();
    });
  });

  describe('createTransactionHTTP', () => {
    it('should create a transaction successfully', async () => {
      const mockFormData = {
        type: 'deposit' as const,
        amount: 5000,
        description: 'Salary payment',
        category: 'Salary',
      };

      const mockResponse = {
        success: true,
        data: {
          id: 'txn_new',
          ...mockFormData,
          date: new Date().toISOString(),
          status: 'completed' as const,
          userId: 'user_1',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        message: 'Transaction created successfully',
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await createTransactionHTTP(mockFormData);

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/api/transactions'),
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(mockFormData),
          cache: 'no-store',
        })
      );

      expect(result.success).toBe(true);
      expect(result.data.id).toBe('txn_new');
      expect(result.data.amount).toBe(5000);
    });

    it('should handle creation errors', async () => {
      const mockFormData = {
        type: 'deposit' as const,
        amount: 5000,
        description: 'Test',
        category: 'Salary',
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 400,
        json: async () => ({ error: 'Invalid data' }),
      });

      await expect(createTransactionHTTP(mockFormData)).rejects.toThrow('Invalid data');
    });

    it('should log POST request', async () => {
      const consoleSpy = jest.spyOn(console, 'log');

      const mockFormData = {
        type: 'withdrawal' as const,
        amount: 1000,
        description: 'ATM Withdrawal',
        category: 'Cash',
      };

      const mockResponse = {
        success: true,
        data: { id: 'txn_test', ...mockFormData },
        message: 'Created',
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      await createTransactionHTTP(mockFormData);

      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('[HTTP POST] Creating transaction:'),
        expect.any(String)
      );

      expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('Data:'), mockFormData);

      consoleSpy.mockRestore();
    });
  });

  describe('fetchAnalyticsHTTP', () => {
    it('should fetch analytics successfully', async () => {
      const mockAnalytics = {
        totalDeposits: 100000,
        totalWithdrawals: 50000,
        balance: 50000,
        transactionCount: 25,
        averageTransaction: 4000,
      };

      const mockResponse = {
        success: true,
        data: mockAnalytics,
        message: 'Analytics fetched successfully',
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await fetchAnalyticsHTTP();

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/api/analytics'),
        expect.objectContaining({
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
          cache: 'no-store',
        })
      );

      expect(result.success).toBe(true);
      expect(result.data.totalDeposits).toBe(100000);
      expect(result.data.totalWithdrawals).toBe(50000);
      expect(result.data.balance).toBe(50000);
      expect(result.data.transactionCount).toBe(25);
      expect(result.data.averageTransaction).toBe(4000);
    });

    it('should handle analytics fetch errors', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 500,
      });

      await expect(fetchAnalyticsHTTP()).rejects.toThrow('Failed to fetch analytics via HTTP');
    });

    it('should log analytics request and response', async () => {
      const consoleSpy = jest.spyOn(console, 'log');

      const mockAnalytics = {
        totalDeposits: 10000,
        totalWithdrawals: 5000,
        balance: 5000,
        transactionCount: 10,
        averageTransaction: 1000,
      };

      const mockResponse = {
        success: true,
        data: mockAnalytics,
        message: 'Success',
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      await fetchAnalyticsHTTP();

      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('[HTTP GET] Fetching analytics:'),
        expect.any(String)
      );

      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('[HTTP GET] Analytics fetched:'),
        expect.objectContaining({
          balance: 5000,
          deposits: 10000,
          withdrawals: 5000,
          count: 10,
        })
      );

      consoleSpy.mockRestore();
    });
  });
});
