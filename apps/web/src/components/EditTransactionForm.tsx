'use client';

/**
 * Edit Transaction Form
 * Transaction edit form with status management capability
 */

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Transaction, TransactionType, TransactionStatus } from '@fintech/shared';
import { Button, Input, Select } from '@fintech/ui';

interface EditTransactionFormProps {
  transaction: Transaction;
  onSuccess: () => void;
  onCancel: () => void;
}

// Validation Schema
const editSchema = yup.object().shape({
  type: yup.string().oneOf(['deposit', 'withdrawal']).required('Type is required'),
  amount: yup
    .number()
    .positive('Amount must be positive')
    .required('Amount is required')
    .typeError('Amount must be a number'),
  description: yup
    .string()
    .min(3, 'Description must be at least 3 characters')
    .max(200, 'Description must be less than 200 characters')
    .required('Description is required'),
  status: yup
    .string()
    .oneOf(['pending', 'completed', 'failed', 'cancelled'])
    .required('Status is required'),
  category: yup.string().optional(),
});

export function EditTransactionForm({
  transaction,
  onSuccess,
  onCancel,
}: EditTransactionFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(editSchema),
    defaultValues: {
      type: transaction.type,
      amount: transaction.amount,
      description: transaction.description,
      status: transaction.status,
      category: transaction.category,
    },
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    setError(null);

    try {
      // Call API to update transaction
      const response = await fetch(`/api/transactions/${transaction.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to update transaction');
      }

      console.log('✅ Transaction updated successfully');
      onSuccess();
    } catch (err) {
      console.error('❌ Error updating transaction:', err);
      setError(err instanceof Error ? err.message : 'Failed to update transaction');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Transaction ID (Read-only) */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Transaction ID</label>
        <input
          type="text"
          value={transaction.id}
          disabled
          className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-500 cursor-not-allowed"
        />
      </div>

      {/* Type */}
      <div>
        <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
          Type <span className="text-red-500">*</span>
        </label>
        <select
          id="type"
          {...register('type')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="deposit">💰 Deposit</option>
          <option value="withdrawal">💸 Withdrawal</option>
        </select>
        {errors.type && <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>}
      </div>

      {/* Amount */}
      <div>
        <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
          Amount <span className="text-red-500">*</span>
        </label>
        <Input
          id="amount"
          type="number"
          step="0.01"
          placeholder="1000.00"
          {...register('amount')}
          error={errors.amount?.message}
        />
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="description"
          {...register('description')}
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          placeholder="Enter transaction description..."
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
        )}
      </div>

      {/* Status - This is the most important part! */}
      <div>
        <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
          Status <span className="text-red-500">*</span>
        </label>
        <select
          id="status"
          {...register('status')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="pending">⏳ Pending</option>
          <option value="completed">✅ Completed</option>
          <option value="failed">❌ Failed</option>
          <option value="cancelled">🚫 Cancelled</option>
        </select>
        {errors.status && <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>}
        <p className="mt-1 text-xs text-gray-500">
          Change the transaction status (Pending, Completed, Failed, Cancelled)
        </p>
      </div>

      {/* Category */}
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
          Category
        </label>
        <select
          id="category"
          {...register('category')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Select category...</option>
          <option value="Food & Dining">🍔 Food & Dining</option>
          <option value="Transportation">🚗 Transportation</option>
          <option value="Shopping">🛍️ Shopping</option>
          <option value="Entertainment">🎮 Entertainment</option>
          <option value="Bills & Utilities">💡 Bills & Utilities</option>
          <option value="Healthcare">🏥 Healthcare</option>
          <option value="Education">📚 Education</option>
          <option value="Investment">💼 Investment</option>
          <option value="Salary">💰 Salary</option>
          <option value="Other">📦 Other</option>
        </select>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-3 pt-4">
        <Button
          type="button"
          variant="ghost"
          onClick={onCancel}
          disabled={isSubmitting}
          className="flex-1"
        >
          Cancel
        </Button>
        <Button type="submit" variant="primary" disabled={isSubmitting} className="flex-1">
          {isSubmitting ? '⏳ Updating...' : '✅ Update Transaction'}
        </Button>
      </div>

      {/* Info */}
      <div className="text-xs text-gray-500 text-center pt-2">
        <p>💡 Tip: You can change the status to track transaction progress</p>
      </div>
    </form>
  );
}
