'use client';

import React, { Fragment } from 'react';
import { useForm } from 'react-hook-form';
import { TransactionFilters as Filters } from '@fintech/shared';
import { Input, Select, Button, Card } from '@fintech/ui';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyFilters: (filters: Filters) => void;
  onReset: () => void;
  currentFilters?: Filters;
}

export function FilterModal({
  isOpen,
  onClose,
  onApplyFilters,
  onReset,
  currentFilters = {},
}: FilterModalProps) {
  const { register, handleSubmit, reset } = useForm<Filters>({
    defaultValues: currentFilters,
  });

  const onSubmit = (data: Filters) => {
    // Remove empty values
    const cleanedFilters = Object.entries(data).reduce((acc, [key, value]) => {
      if (value !== '' && value !== undefined && value !== null) {
        acc[key as keyof Filters] = value;
      }
      return acc;
    }, {} as Filters);
    onApplyFilters(cleanedFilters);
    onClose();
  };

  const handleReset = () => {
    reset();
    onReset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex items-center justify-center min-h-screen p-4">
          <Card className="w-full max-w-2xl animate-slide-up" elevation="lg" padding="lg">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Advanced Filters</h2>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Transaction Type
                  </label>
                  <Select
                    {...register('type')}
                    options={[
                      { value: '', label: 'All' },
                      { value: 'deposit', label: '💰 Deposit' },
                      { value: 'withdrawal', label: '💸 Withdrawal' },
                    ]}
                    fullWidth
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <Select
                    {...register('status')}
                    options={[
                      { value: '', label: 'All' },
                      { value: 'completed', label: '✅ Completed' },
                      { value: 'pending', label: '⏳ Pending' },
                      { value: 'failed', label: '❌ Failed' },
                    ]}
                    fullWidth
                  />
                </div>
              </div>

              {/* Row 2 - Date Range */}
              <div className="border-t pt-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  Date Range
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input {...register('dateFrom')} type="date" label="From Date" fullWidth />
                  <Input {...register('dateTo')} type="date" label="To Date" fullWidth />
                </div>
              </div>

              {/* Row 3 - Amount Range */}
              <div className="border-t pt-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Amount Range
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    {...register('minAmount', { valueAsNumber: true })}
                    type="number"
                    label="Min Amount"
                    placeholder="0"
                    fullWidth
                  />
                  <Input
                    {...register('maxAmount', { valueAsNumber: true })}
                    type="number"
                    label="Max Amount"
                    placeholder="10,000,000"
                    fullWidth
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 justify-end pt-6 border-t">
                <Button type="button" variant="ghost" onClick={handleReset}>
                  🗑️ Clear All
                </Button>
                <Button type="button" variant="outline" onClick={onClose}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  ✓ Apply Filters
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </>
  );
}
