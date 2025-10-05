/**
 * TransactionList Component Tests
 */

import { render, screen } from '@testing-library/react';
import { TransactionList } from '../TransactionList';
import { Transaction } from '@fintech/shared';

const mockTransactions: Transaction[] = [
  {
    id: 'txn_1',
    type: 'deposit',
    amount: 1000,
    description: 'Salary payment',
    date: new Date().toISOString(),
    status: 'completed',
    category: 'Salary',
    userId: 'user_123',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'txn_2',
    type: 'withdrawal',
    amount: 500,
    description: 'Grocery shopping',
    date: new Date().toISOString(),
    status: 'completed',
    category: 'Groceries',
    userId: 'user_123',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

describe('TransactionList', () => {
  it('should render loading state', () => {
    render(<TransactionList transactions={[]} isLoading={true} />);

    // Should show loading skeleton
    const skeletons = screen.getAllByRole('article');
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('should render empty state when no transactions', () => {
    render(<TransactionList transactions={[]} isLoading={false} />);

    expect(screen.getByText('No transactions found')).toBeInTheDocument();
    expect(screen.getByText('Start by adding your first transaction')).toBeInTheDocument();
  });

  it('should render list of transactions', () => {
    render(<TransactionList transactions={mockTransactions} isLoading={false} />);

    expect(screen.getByText('Salary payment')).toBeInTheDocument();
    expect(screen.getByText('Grocery shopping')).toBeInTheDocument();
  });

  it('should display transaction amounts correctly', () => {
    render(<TransactionList transactions={mockTransactions} isLoading={false} />);

    // Deposits should have +
    expect(screen.getByText(/\+/)).toBeInTheDocument();
    // Withdrawals should have -
    expect(screen.getByText(/-/)).toBeInTheDocument();
  });

  it('should display transaction status', () => {
    render(<TransactionList transactions={mockTransactions} isLoading={false} />);

    const completedBadges = screen.getAllByText('completed');
    expect(completedBadges.length).toBe(2);
  });

  it('should handle pending transactions', () => {
    const pendingTransaction: Transaction = {
      ...mockTransactions[0],
      id: 'txn_pending',
      status: 'pending',
      description: 'Pending payment',
    };

    render(<TransactionList transactions={[pendingTransaction]} isLoading={false} />);

    expect(screen.getByText('pending')).toBeInTheDocument();
    expect(screen.getByText('Pending payment')).toBeInTheDocument();
  });

  it('should display categories', () => {
    render(<TransactionList transactions={mockTransactions} isLoading={false} />);

    expect(screen.getByText(/Salary/)).toBeInTheDocument();
    expect(screen.getByText(/Groceries/)).toBeInTheDocument();
  });
});
