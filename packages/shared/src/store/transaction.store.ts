/**
 * Transaction Store (Zustand)
 * Manages global transaction state with real-time updates
 */

import { create } from 'zustand';
import {
  Transaction,
  TransactionFilters,
  TransactionSortOptions,
  PaginationOptions,
  TransactionAnalytics,
  TransactionStatus,
} from '../types';
import {
  fetchTransactionsHTTP,
  createTransactionHTTP,
  fetchAnalyticsHTTP,
} from '../api/transaction-http.api';

interface TransactionState {
  transactions: Transaction[];
  analytics: TransactionAnalytics | null;
  filters: TransactionFilters;
  sortOptions: TransactionSortOptions;
  pagination: PaginationOptions;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
  lastUpdate: number | null;
}

interface TransactionActions {
  loadTransactions: () => Promise<void>;
  addTransaction: (data: any) => Promise<void>;
  updateStatus: (id: string, status: TransactionStatus) => Promise<void>;
  loadAnalytics: () => Promise<void>;
  setFilters: (filters: TransactionFilters) => void;
  setSortOptions: (sortOptions: TransactionSortOptions) => void;
  setPage: (page: number) => void;
  startPolling: () => void;
  stopPolling: () => void;
  connectWebSocket: (wsService: any) => void;
  disconnectWebSocket: () => void;
  clearError: () => void;
  reset: () => void;
}

type TransactionStore = TransactionState & TransactionActions;

let pollingInterval: NodeJS.Timeout | null = null;
let wsUnsubscribers: Array<() => void> = [];

/**
 * Zustand store for transactions
 * Implements Repository pattern for data access
 */
export const useTransactionStore = create<TransactionStore>((set, get) => ({
  // Initial state
  transactions: [],
  analytics: null,
  filters: {},
  sortOptions: { field: 'date', order: 'desc' },
  pagination: { page: 1, pageSize: 10 },
  totalPages: 0,
  isLoading: false,
  error: null,
  lastUpdate: null,

  // Actions
  loadTransactions: async () => {
    set({ isLoading: true, error: null });

    try {
      const { filters, sortOptions, pagination } = get();

      // 🌐 استفاده از Real HTTP API - ببین Network Tab!
      const response = await fetchTransactionsHTTP(filters, sortOptions, pagination);

      set({
        transactions: response.data.data,
        totalPages: response.data.pagination.totalPages,
        isLoading: false,
        lastUpdate: Date.now(),
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load transactions';
      set({
        isLoading: false,
        error: errorMessage,
      });
    }
  },

  addTransaction: async (data) => {
    set({ isLoading: true, error: null });

    try {
      // استفاده از HTTP API به جای mock API
      const response = await createTransactionHTTP(data);

      console.log('✅ [Store] Transaction created via HTTP:', response.data.id);

      // بعد از add، به صفحه 1 برمیگردیم تا transaction جدید رو ببینیم
      set((state) => ({
        pagination: { ...state.pagination, page: 1 },
        sortOptions: { field: 'date', order: 'desc' }, // Sort by newest
      }));

      // Reload transactions و analytics
      await get().loadTransactions();
      await get().loadAnalytics();

      set({ isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create transaction';
      set({
        isLoading: false,
        error: errorMessage,
      });
      throw error;
    }
  },

  updateStatus: async (id: string, status: TransactionStatus) => {
    set({ error: null });

    try {
      // TODO: Implement HTTP API endpoint for status updates
      // For now, just update locally
      set((state) => ({
        transactions: state.transactions.map((txn) => 
          txn.id === id ? { ...txn, status, updatedAt: new Date().toISOString() } : txn
        ),
        lastUpdate: Date.now(),
      }));

      // Reload analytics
      await get().loadAnalytics();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update status';
      set({ error: errorMessage });
      throw error;
    }
  },

  loadAnalytics: async () => {
    try {
      // استفاده از HTTP API به جای mock API
      const response = await fetchAnalyticsHTTP();
      set({ analytics: response.data });
      console.log('✅ [Store] Analytics loaded via HTTP:', response.data);
    } catch (error) {
      console.error('❌ [Store] Failed to load analytics:', error);
    }
  },

  setFilters: (filters: TransactionFilters) => {
    set({ filters, pagination: { ...get().pagination, page: 1 } });
    get().loadTransactions();
  },

  setSortOptions: (sortOptions: TransactionSortOptions) => {
    set({ sortOptions });
    get().loadTransactions();
  },

  setPage: (page: number) => {
    set((state) => ({
      pagination: { ...state.pagination, page },
    }));
    get().loadTransactions();
  },

  startPolling: () => {
    // Poll for new transactions every 30 seconds
    if (pollingInterval) return;

    pollingInterval = setInterval(async () => {
      try {
        const response = await pollNewTransactions();
        if (response.success && response.data) {
          set((state) => ({
            transactions: [response.data, ...state.transactions],
            lastUpdate: Date.now(),
          }));
          // Update analytics
          get().loadAnalytics();
        }
      } catch (error) {
        console.error('Polling error:', error);
      }
    }, 30000); // 30 seconds
  },

  stopPolling: () => {
    if (pollingInterval) {
      clearInterval(pollingInterval);
      pollingInterval = null;
    }
  },

  connectWebSocket: (wsService: any) => {
    console.log('🔌 [Store] Connecting to WebSocket...');

    // Subscribe to new transactions
    const unsubscribeNew = wsService.on('transaction:new', (data: any) => {
      console.log('🆕 [Store] New transaction received:', data.transaction);

      // Add new transaction to the beginning of the list
      set((state) => ({
        transactions: [data.transaction, ...state.transactions],
        lastUpdate: Date.now(),
      }));

      // Update analytics
      get().loadAnalytics();
    });

    // Subscribe to transaction updates
    const unsubscribeUpdate = wsService.on('transaction:update', (data: any) => {
      console.log('🔄 [Store] Transaction updated:', data.transactionId, data.status);

      // Update transaction status
      set((state) => ({
        transactions: state.transactions.map((txn) =>
          txn.id === data.transactionId ? { ...txn, status: data.status } : txn
        ),
        lastUpdate: Date.now(),
      }));

      // Update analytics
      get().loadAnalytics();
    });

    // Store unsubscribers
    wsUnsubscribers = [unsubscribeNew, unsubscribeUpdate];

    console.log('✅ [Store] WebSocket connected and listeners added');
  },

  disconnectWebSocket: () => {
    console.log('🔌 [Store] Disconnecting WebSocket...');

    // Unsubscribe all listeners
    wsUnsubscribers.forEach((unsubscribe) => unsubscribe());
    wsUnsubscribers = [];

    console.log('✅ [Store] WebSocket disconnected');
  },

  clearError: () => {
    set({ error: null });
  },

  reset: () => {
    get().stopPolling();
    get().disconnectWebSocket();
    set({
      transactions: [],
      analytics: null,
      filters: {},
      sortOptions: { field: 'date', order: 'desc' },
      pagination: { page: 1, pageSize: 10 },
      totalPages: 0,
      isLoading: false,
      error: null,
      lastUpdate: null,
    });
  },
}));

/**
 * Selector hooks for performance
 */
export const useTransactions = () => useTransactionStore((state) => state.transactions);
export const useTransactionAnalytics = () => useTransactionStore((state) => state.analytics);
export const useTransactionFilters = () => useTransactionStore((state) => state.filters);
