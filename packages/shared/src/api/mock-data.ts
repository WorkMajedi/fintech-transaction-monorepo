/**
 * Mock Data Generator
 * Simulates a real backend with realistic data
 */

import { Transaction, User, TransactionType } from '../types';

const TRANSACTION_CATEGORIES = [
  'Salary',
  'Groceries',
  'Rent',
  'Entertainment',
  'Shopping',
  'Utilities',
  'Transportation',
  'Healthcare',
  'Dining',
  'Investment',
];

const DESCRIPTIONS = {
  deposit: [
    'Monthly salary',
    'Freelance payment',
    'Investment return',
    'Refund received',
    'Bonus payment',
    'Side income',
  ],
  withdrawal: [
    'Grocery shopping',
    'Restaurant bill',
    'Online purchase',
    'Utility payment',
    'Rent payment',
    'Entertainment expense',
  ],
};

/**
 * Generates a random transaction with current timestamp
 * Used for newly added transactions (should be at the top of the list)
 */
export const generateMockTransaction = (userId: string): Transaction => {
  const types: TransactionType[] = ['deposit', 'withdrawal'];
  const type = types[Math.floor(Math.random() * types.length)];
  const descriptions = DESCRIPTIONS[type];
  const date = new Date(); // Use current time, not random past date

  return {
    id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type,
    amount: Math.floor(Math.random() * 5000) + 10,
    description: descriptions[Math.floor(Math.random() * descriptions.length)],
    date: date.toISOString(),
    status: Math.random() > 0.1 ? 'completed' : 'pending',
    category: TRANSACTION_CATEGORIES[Math.floor(Math.random() * TRANSACTION_CATEGORIES.length)],
    userId,
    createdAt: date.toISOString(),
    updatedAt: date.toISOString(),
  };
};

/**
 * Generates multiple mock transactions with realistic date distribution
 * Ensures some transactions are from today for filter testing
 */
export const generateMockTransactions = (count: number, userId: string): Transaction[] => {
  const transactions: Transaction[] = [];

  // Generate transactions with realistic date distribution:
  // - 30% from today (to make "Today" filter useful)
  // - 30% from last 7 days
  // - 40% from last 90 days

  const todayCount = Math.floor(count * 0.3); // 30% today
  const weekCount = Math.floor(count * 0.3); // 30% last week
  const monthCount = count - todayCount - weekCount; // Rest distributed

  // Today's transactions (random times in the past 12 hours, always before now)
  for (let i = 0; i < todayCount; i++) {
    const now = new Date();
    const currentTimeMs = now.getTime();
    const twelveHoursAgoMs = currentTimeMs - 12 * 60 * 60 * 1000; // 12 hours in milliseconds

    // Random timestamp between 12 hours ago and now (always in the past)
    const randomTimeMs =
      twelveHoursAgoMs + Math.floor(Math.random() * (currentTimeMs - twelveHoursAgoMs));
    const date = new Date(randomTimeMs);

    transactions.push(generateTransactionWithDate(userId, date));
  }

  // Last 7 days
  for (let i = 0; i < weekCount; i++) {
    const date = new Date();
    const daysAgo = Math.floor(Math.random() * 7) + 1; // 1-7 days ago
    date.setDate(date.getDate() - daysAgo);
    date.setHours(Math.floor(Math.random() * 24));
    date.setMinutes(Math.floor(Math.random() * 60));
    transactions.push(generateTransactionWithDate(userId, date));
  }

  // Last 90 days
  for (let i = 0; i < monthCount; i++) {
    const date = new Date();
    const daysAgo = Math.floor(Math.random() * 83) + 8; // 8-90 days ago
    date.setDate(date.getDate() - daysAgo);
    date.setHours(Math.floor(Math.random() * 24));
    date.setMinutes(Math.floor(Math.random() * 60));
    transactions.push(generateTransactionWithDate(userId, date));
  }

  return transactions;
};

/**
 * Helper: Generate transaction with specific date
 */
const generateTransactionWithDate = (userId: string, date: Date): Transaction => {
  const types: TransactionType[] = ['deposit', 'withdrawal'];
  const type = types[Math.floor(Math.random() * types.length)];
  const descriptions = DESCRIPTIONS[type];

  return {
    id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type,
    amount: Math.floor(Math.random() * 5000) + 10,
    description: descriptions[Math.floor(Math.random() * descriptions.length)],
    date: date.toISOString(),
    status: Math.random() > 0.1 ? 'completed' : 'pending',
    category: TRANSACTION_CATEGORIES[Math.floor(Math.random() * TRANSACTION_CATEGORIES.length)],
    userId,
    createdAt: date.toISOString(),
    updatedAt: date.toISOString(),
  };
};

/**
 * Mock user data
 */
export const MOCK_USER: User = {
  id: 'user_123',
  email: 'demo@fintech.app',
  name: 'Demo User',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Demo',
  role: 'user',
};

/**
 * Mock JWT tokens
 */
export const generateMockTokens = () => {
  const accessToken = `mock.${btoa(JSON.stringify({ userId: MOCK_USER.id, exp: Date.now() + 3600000 }))}.signature`;
  const refreshToken = `refresh.${btoa(JSON.stringify({ userId: MOCK_USER.id, exp: Date.now() + 86400000 }))}.signature`;
  return { accessToken, refreshToken };
};

/**
 * Storage key for persisting transactions
 */
const STORAGE_KEY = 'fintech_transactions';

/**
 * Global store to persist data across hot reloads in development
 * This ensures data isn't lost when Next.js hot-reloads modules
 */
declare global {
  var __mockTransactionsStore:
    | {
        data: Transaction[];
        isInitialized: boolean;
      }
    | undefined;
}

/**
 * Get or initialize the global store
 */
const getStore = () => {
  if (!global.__mockTransactionsStore) {
    global.__mockTransactionsStore = {
      data: [],
      isInitialized: false,
    };
  }
  return global.__mockTransactionsStore;
};

/**
 * Initialize mock data (lazy loading)
 * Only initializes once per server instance, persists across hot reloads
 */
const initializeMockData = (): void => {
  const store = getStore();

  if (store.isInitialized) {
    console.log(`♻️ [Mock Data] Using existing store with ${store.data.length} transactions`);
    return;
  }

  // Generate initial mock data (only once)
  store.data = generateMockTransactions(50, MOCK_USER.id);
  store.isInitialized = true;
  console.log(`🎬 [Mock Data] Initialized NEW store with ${store.data.length} transactions`);
};

/**
 * Saves transactions to localStorage (no-op on server)
 * Kept for backward compatibility but not used
 */
const saveToStorage = (transactions: Transaction[]): void => {
  // No-op: Server-side in-memory only
};

/**
 * Gets current mock transactions
 */
export const getMockTransactions = (): Transaction[] => {
  initializeMockData();
  return getStore().data;
};

/**
 * Sets mock transactions
 */
export const setMockTransactions = (transactions: Transaction[]): void => {
  const store = getStore();
  store.data = transactions;
  saveToStorage(transactions);
};

/**
 * Adds a transaction to the mock dataset
 */
export const addMockTransactionToData = (transaction: Transaction): void => {
  initializeMockData();
  const store = getStore();
  store.data = [transaction, ...store.data];
  saveToStorage(store.data);
  console.log(`✅ [Mock Data] Transaction added: ${transaction.id}, Total: ${store.data.length}`);
};

/**
 * Updates a transaction in the dataset
 */
export const updateMockTransaction = (
  id: string,
  updates: Partial<Transaction>
): Transaction | null => {
  initializeMockData();
  const store = getStore();
  const index = store.data.findIndex((t) => t.id === id);
  if (index === -1) {
    console.log(`❌ [Mock Data] Transaction not found: ${id}`);
    console.log(
      `   📋 Available IDs:`,
      store.data.slice(0, 5).map((t) => t.id)
    );
    return null;
  }

  const oldTransaction = { ...store.data[index] };
  store.data[index] = {
    ...store.data[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  saveToStorage(store.data);
  console.log(`✅ [Mock Data] Transaction updated: ${id}`);
  console.log(`   📝 Changes:`, {
    old: {
      type: oldTransaction.type,
      amount: oldTransaction.amount,
      status: oldTransaction.status,
    },
    new: {
      type: store.data[index].type,
      amount: store.data[index].amount,
      status: store.data[index].status,
    },
  });
  console.log(`   📊 Total transactions in store: ${store.data.length}`);
  return store.data[index];
};

/**
 * Simulates adding a new transaction (for real-time updates)
 */
export const addMockTransaction = (): Transaction => {
  const newTransaction = generateMockTransaction(MOCK_USER.id);
  addMockTransactionToData(newTransaction);
  return newTransaction;
};

/**
 * Clears all transactions and regenerates with fresh data
 */
export const clearMockTransactions = (): void => {
  const store = getStore();
  store.data = generateMockTransactions(50, MOCK_USER.id);
  store.isInitialized = true;
  saveToStorage(store.data);
  console.log(`🔄 [Mock Data] Cleared and regenerated ${store.data.length} transactions`);
};

/**
 * Generates a transaction with a specific date offset (in days)
 * For today (daysOffset = 0), ensures timestamp is BEFORE current time
 */
export const generateMockTransactionWithDate = (
  userId: string,
  daysOffset: number = 0
): Transaction => {
  const types: TransactionType[] = ['deposit', 'withdrawal'];
  const type = types[Math.floor(Math.random() * types.length)];
  const descriptions = DESCRIPTIONS[type];
  
  const now = new Date();
  const date = new Date();
  date.setDate(date.getDate() - daysOffset);
  
  if (daysOffset === 0) {
    // For TODAY: Random time between start of day and NOW (never in the future)
    const startOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const currentTime = now.getTime();
    const startOfDayTime = startOfDay.getTime();
    const randomTime = startOfDayTime + Math.floor(Math.random() * (currentTime - startOfDayTime));
    date.setTime(randomTime);
  } else {
    // For other days: Random time during that day (24 hours)
    date.setHours(Math.floor(Math.random() * 24));
    date.setMinutes(Math.floor(Math.random() * 60));
  }

  return {
    id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type,
    amount: Math.floor(Math.random() * 5000) + 10,
    description: descriptions[Math.floor(Math.random() * descriptions.length)],
    date: date.toISOString(),
    status: Math.random() > 0.1 ? 'completed' : 'pending',
    category: TRANSACTION_CATEGORIES[Math.floor(Math.random() * TRANSACTION_CATEGORIES.length)],
    userId,
    createdAt: date.toISOString(),
    updatedAt: date.toISOString(),
  };
};

/**
 * Generates realistic mock data with recent transactions
 */
export const generateRealisticMockData = (userId: string): Transaction[] => {
  const transactions: Transaction[] = [];

  // Generate 10 transactions from today
  for (let i = 0; i < 10; i++) {
    transactions.push(generateMockTransactionWithDate(userId, 0));
  }

  // Generate 15 from last week
  for (let i = 0; i < 15; i++) {
    transactions.push(generateMockTransactionWithDate(userId, Math.floor(Math.random() * 7)));
  }

  // Generate 15 from last month
  for (let i = 0; i < 15; i++) {
    transactions.push(generateMockTransactionWithDate(userId, Math.floor(Math.random() * 30)));
  }

  // Generate 10 older ones
  for (let i = 0; i < 10; i++) {
    transactions.push(generateMockTransactionWithDate(userId, Math.floor(Math.random() * 90)));
  }

  return transactions;
};

/**
 * Reset to realistic mock data with today's transactions
 */
export const resetToRealisticData = (): void => {
  const store = getStore();
  store.data = generateRealisticMockData(MOCK_USER.id);
  store.isInitialized = true;
  saveToStorage(store.data);
  console.log(`🔄 [Mock Data] Reset to realistic data: ${store.data.length} transactions`);
};
