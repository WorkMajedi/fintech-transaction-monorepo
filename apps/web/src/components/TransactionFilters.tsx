'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { TransactionFilters as Filters } from '@fintech/shared';
import { Input, Select, Button, Card } from '@fintech/ui';

interface TransactionFiltersProps {
  onApplyFilters: (filters: Filters) => void;
  onReset: () => void;
}

export function TransactionFilters({ onApplyFilters, onReset }: TransactionFiltersProps) {
  const { register, handleSubmit, reset, setValue } = useForm<Filters>();

  const onSubmit = (data: Filters) => {
    // Remove empty values
    const cleanedFilters = Object.entries(data).reduce((acc, [key, value]) => {
      if (value !== '' && value !== undefined) {
        acc[key as keyof Filters] = value;
      }
      return acc;
    }, {} as Filters);
    onApplyFilters(cleanedFilters);
  };

  const handleReset = () => {
    reset();
    onReset();
  };

  const applyQuickFilter = (type: 'today' | 'week' | 'month') => {
    const today = new Date();
    const dateFrom = new Date();

    switch (type) {
      case 'today':
        // Today: same day
        break;
      case 'week':
        // Last 7 days
        dateFrom.setDate(today.getDate() - 7);
        break;
      case 'month':
        // Last 30 days
        dateFrom.setDate(today.getDate() - 30);
        break;
    }

    const fromStr = dateFrom.toISOString().split('T')[0];
    const toStr = today.toISOString().split('T')[0];

    setValue('dateFrom', fromStr);
    setValue('dateTo', toStr);

    onApplyFilters({
      dateFrom: fromStr,
      dateTo: toStr,
    });
  };

  return (
    <Card className="mb-6" elevation="sm" padding="md">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Quick Filters */}
        <div className="flex flex-wrap gap-2 pb-4 border-b border-gray-200">
          <span className="text-sm font-medium text-gray-700 self-center">Quick:</span>
          <Button type="button" variant="ghost" size="sm" onClick={() => applyQuickFilter('today')}>
            📅 Today
          </Button>
          <Button type="button" variant="ghost" size="sm" onClick={() => applyQuickFilter('week')}>
            📆 Last 7 Days
          </Button>
          <Button type="button" variant="ghost" size="sm" onClick={() => applyQuickFilter('month')}>
            🗓️ Last 30 Days
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Select
            {...register('type')}
            label="Transaction Type"
            options={[
              { value: '', label: 'All Types' },
              { value: 'deposit', label: 'Deposit' },
              { value: 'withdrawal', label: 'Withdrawal' },
            ]}
            fullWidth
          />

          <Select
            {...register('status')}
            label="Status"
            options={[
              { value: '', label: 'All Statuses' },
              { value: 'completed', label: 'Completed' },
              { value: 'pending', label: 'Pending' },
              { value: 'failed', label: 'Failed' },
            ]}
            fullWidth
          />

          <Input {...register('dateFrom')} type="date" label="From Date" fullWidth />

          <Input {...register('dateTo')} type="date" label="To Date" fullWidth />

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
            placeholder="10000"
            fullWidth
          />
        </div>

        <div className="flex gap-2 justify-end">
          <Button type="button" variant="ghost" onClick={handleReset}>
            Reset
          </Button>
          <Button type="submit" variant="primary">
            Apply Filters
          </Button>
        </div>
      </form>
    </Card>
  );
}
