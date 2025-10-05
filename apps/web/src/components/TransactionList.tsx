'use client';

import React, { memo } from 'react';
import { Virtuoso } from 'react-virtuoso';
import { Transaction, formatCurrency, formatDate } from '@fintech/shared';
import { TransactionCard } from '@fintech/ui';
import { Card } from '@fintech/ui';

interface TransactionListProps {
  transactions: Transaction[];
  isLoading?: boolean;
  onEdit?: (transaction: Transaction) => void;
}

const EmptyState = () => (
  <Card className="text-center py-12" elevation="sm">
    <div className="text-gray-400 text-4xl mb-4">📊</div>
    <h3 className="text-lg font-medium text-gray-900 mb-2">No transactions found</h3>
    <p className="text-gray-600">Start by adding your first transaction</p>
  </Card>
);

const LoadingState = () => (
  <div className="space-y-4">
    {[...Array(5)].map((_, i) => (
      <Card key={i} className="animate-pulse" elevation="sm" padding="md">
        <div className="h-20 bg-gray-200 rounded"></div>
      </Card>
    ))}
  </div>
);

export const TransactionList = memo(function TransactionList({
  transactions,
  isLoading,
  onEdit,
}: TransactionListProps) {
  if (isLoading) {
    return <LoadingState />;
  }

  if (transactions.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-3">
      {transactions.map((transaction) => (
        <TransactionCard
          key={transaction.id}
          transaction={transaction}
          onClick={() => console.log('Transaction clicked:', transaction.id)}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
});
