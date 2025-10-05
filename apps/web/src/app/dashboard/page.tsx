'use client';

import { useEffect, useState } from 'react';
import {
  useTransactionStore,
  TransactionFilters as Filters,
  TransactionSortOptions,
  Transaction,
} from '@fintech/shared';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardHeader } from '@/components/DashboardHeader';
import { AnalyticsDashboard } from '@/components/AnalyticsDashboard';
import { TransactionFilters } from '@/components/TransactionFilters';
import { AddTransactionForm } from '@/components/AddTransactionForm';
import { EditTransactionForm } from '@/components/EditTransactionForm';
import { TransactionList } from '@/components/TransactionList';
import { Pagination } from '@/components/Pagination';
import { Button, Select, Card, Modal } from '@fintech/ui';

export default function DashboardPage() {
  const {
    transactions,
    analytics,
    isLoading,
    pagination,
    totalPages,
    loadTransactions,
    loadAnalytics,
    setFilters,
    setSortOptions,
    setPage,
    startPolling,
    stopPolling,
  } = useTransactionStore();

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  useEffect(() => {
    loadTransactions();
    loadAnalytics();
    // Polling disabled - only manual updates
    // startPolling();

    return () => {
      stopPolling();
    };
  }, [loadTransactions, loadAnalytics, stopPolling]);

  useEffect(() => {
    setLastUpdate(new Date());
  }, [transactions]);

  const handleApplyFilters = (filters: Filters) => {
    setFilters(filters);
  };

  const handleResetFilters = () => {
    setFilters({});
  };

  const handleSortChange = (value: string) => {
    const [field, order] = value.split('-') as [string, 'asc' | 'desc'];
    setSortOptions({ field, order } as TransactionSortOptions);
  };

  const handleResetData = async () => {
    if (
      confirm(
        'Reset to realistic mock data? This will generate fresh transactions with recent dates.'
      )
    ) {
      const { resetToRealisticData } = await import('@fintech/shared');
      resetToRealisticData();
      loadTransactions();
      loadAnalytics();
    }
  };

  const handleEditTransaction = (transaction: Transaction) => {
    console.log('✏️ Editing transaction:', transaction.id);
    setEditingTransaction(transaction);
  };

  const handleEditSuccess = () => {
    console.log('✅ Transaction updated, reloading...');
    setEditingTransaction(null);
    loadTransactions();
    loadAnalytics();
  };

  const handleEditCancel = () => {
    console.log('❌ Edit cancelled');
    setEditingTransaction(null);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <DashboardHeader />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Analytics Section */}
          <AnalyticsDashboard analytics={analytics} />

          {/* Controls Section */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-semibold text-gray-900">Transactions</h2>
              {lastUpdate && (
                <span className="text-xs text-gray-500">
                  Last updated: {lastUpdate.toLocaleTimeString()}
                </span>
              )}
            </div>
            <div className="flex gap-2 w-full sm:w-auto flex-wrap">
              <Select
                options={[
                  { value: 'date-desc', label: 'Latest First' },
                  { value: 'date-asc', label: 'Oldest First' },
                  { value: 'amount-desc', label: 'Highest Amount' },
                  { value: 'amount-asc', label: 'Lowest Amount' },
                ]}
                onChange={(e) => handleSortChange(e.target.value)}
                className="w-full sm:w-48"
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={handleResetData}
                title="Reset to realistic mock data with recent dates"
              >
                🔄 Reset Data
              </Button>
              <Button variant="primary" onClick={() => setShowAddForm(!showAddForm)}>
                {showAddForm ? 'Hide Form' : '+ Add Transaction'}
              </Button>
            </div>
          </div>

          {/* Add Transaction Modal */}
          <Modal
            isOpen={showAddForm}
            onClose={() => setShowAddForm(false)}
            title="Add New Transaction"
            size="md"
          >
            <AddTransactionForm
              onSuccess={() => {
                setShowAddForm(false);
                loadTransactions();
                loadAnalytics();
              }}
            />
          </Modal>

          {/* Edit Transaction Modal */}
          <Modal
            isOpen={!!editingTransaction}
            onClose={handleEditCancel}
            title="Edit Transaction"
            size="md"
          >
            {editingTransaction && (
              <EditTransactionForm
                transaction={editingTransaction}
                onSuccess={handleEditSuccess}
                onCancel={handleEditCancel}
              />
            )}
          </Modal>

          {/* Filters */}
          <TransactionFilters onApplyFilters={handleApplyFilters} onReset={handleResetFilters} />

          {/* Transaction List */}
          <TransactionList
            transactions={transactions}
            isLoading={isLoading}
            onEdit={handleEditTransaction}
          />

          {/* Pagination */}
          <Pagination
            currentPage={pagination.page}
            totalPages={totalPages}
            onPageChange={setPage}
            isLoading={isLoading}
          />

          {/* Last Update Indicator */}
          <Card className="mt-6 text-center" elevation="sm" padding="sm">
            <p className="text-xs text-gray-500 flex items-center justify-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Manual updates only • Add or Edit transactions to see changes
              {lastUpdate && (
                <span className="text-gray-400">
                  • Last updated: {lastUpdate.toLocaleTimeString()}
                </span>
              )}
            </p>
          </Card>
        </main>
      </div>
    </ProtectedRoute>
  );
}
