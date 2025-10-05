'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  TransactionFormData,
  transactionValidationSchema,
  useTransactionStore,
} from '@fintech/shared';
import { Input, Select, Button, Card } from '@fintech/ui';

interface AddTransactionFormProps {
  onSuccess?: () => void;
}

export function AddTransactionForm({ onSuccess }: AddTransactionFormProps) {
  const addTransaction = useTransactionStore((state) => state.addTransaction);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TransactionFormData>({
    resolver: yupResolver(transactionValidationSchema),
    mode: 'onBlur',
  });

  const onSubmit = async (data: TransactionFormData) => {
    setIsSubmitting(true);
    setSuccessMessage(null);

    try {
      await addTransaction(data);
      setSuccessMessage('Transaction added successfully!');
      reset();
      onSuccess?.();
    } catch (error) {
      console.error('Failed to add transaction:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card elevation="sm" padding="md">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Add New Transaction
      </h3>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            {...register('type')}
            label="Transaction Type*"
            placeholder="Select type"
            options={[
              { value: 'deposit', label: 'Deposit' },
              { value: 'withdrawal', label: 'Withdrawal' },
            ]}
            error={errors.type?.message}
            fullWidth
          />

          <Input
            {...register('amount', { valueAsNumber: true })}
            type="number"
            label="Amount*"
            placeholder="0.00"
            error={errors.amount?.message}
            fullWidth
          />
        </div>

        <Input
          {...register('description')}
          type="text"
          label="Description*"
          placeholder="Enter transaction description"
          error={errors.description?.message}
          fullWidth
        />

        <Input
          {...register('category')}
          type="text"
          label="Category (Optional)"
          placeholder="e.g., Groceries, Salary"
          error={errors.category?.message}
          fullWidth
        />

        {successMessage && (
          <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-600">{successMessage}</p>
          </div>
        )}

        <div className="flex gap-2 justify-end">
          <Button
            type="button"
            variant="ghost"
            onClick={() => reset()}
            disabled={isSubmitting}
          >
            Clear
          </Button>
          <Button
            type="submit"
            variant="primary"
            isLoading={isSubmitting}
          >
            Add Transaction
          </Button>
        </div>
      </form>
    </Card>
  );
}

