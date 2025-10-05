/**
 * TransactionCard Component (Molecule)
 * Displays a single transaction with all details
 */

import React from 'react';
import { Transaction } from '@fintech/shared';
import { formatCurrency, formatRelativeTime, formatDate } from '@fintech/shared';
import { Card } from '../../atoms/Card/Card';
import { Badge } from '../../atoms/Badge/Badge';
import clsx from 'clsx';

export interface TransactionCardProps {
  transaction: Transaction;
  onClick?: () => void;
  onEdit?: (transaction: Transaction) => void;
  className?: string;
}

export const TransactionCard: React.FC<TransactionCardProps> = ({
  transaction,
  onClick,
  onEdit,
  className,
}) => {
  const isDeposit = transaction.type === 'deposit';

  const statusVariant = {
    completed: 'success' as const,
    pending: 'warning' as const,
    failed: 'error' as const,
    cancelled: 'error' as const,
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card onClick
    if (onEdit) {
      onEdit(transaction);
    }
  };

  return (
    <Card
      className={clsx('hover:shadow-lg transition-shadow', onClick && 'cursor-pointer', className)}
      onClick={onClick}
      padding="md"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-gray-900">{transaction.description}</h3>
            <Badge variant={statusVariant[transaction.status]} size="sm">
              {transaction.status}
            </Badge>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-sm text-gray-500">{formatRelativeTime(transaction.date)}</p>
            <p className="text-xs text-gray-400">
              {formatDate(transaction.date, 'MMM dd, yyyy - HH:mm')}
            </p>
          </div>
          {transaction.category && (
            <p className="text-xs text-gray-400 mt-1">📁 {transaction.category}</p>
          )}
        </div>
        <div className="flex flex-col items-end gap-2">
          <p className={clsx('text-xl font-bold', isDeposit ? 'text-green-600' : 'text-red-600')}>
            {isDeposit ? '+' : '-'}
            {formatCurrency(transaction.amount)}
          </p>
          <p className="text-xs text-gray-400 capitalize">{transaction.type}</p>
          {onEdit && (
            <button
              onClick={handleEditClick}
              className="mt-2 px-3 py-1 text-xs font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 border border-blue-300 rounded-md transition-colors"
              title="Edit transaction"
            >
              ✏️ Edit
            </button>
          )}
        </div>
      </div>
    </Card>
  );
};
