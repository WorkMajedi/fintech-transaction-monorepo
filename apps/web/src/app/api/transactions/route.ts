/**
 * Real API Endpoint for Transactions
 * This is a REAL HTTP endpoint that receives actual requests
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  getMockTransactions,
  addMockTransactionToData,
  TransactionFilters,
  TransactionSortOptions,
  PaginationOptions,
  Transaction,
  TransactionFormData,
  MOCK_USER,
} from '@fintech/shared';

// Simulate network delay (like a real API)
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Filter transactions
const filterTransactions = (
  transactions: Transaction[],
  filters: TransactionFilters
): Transaction[] => {
  return transactions.filter((txn) => {
    if (filters.type && txn.type !== filters.type) return false;
    if (filters.status && txn.status !== filters.status) return false;

    if (filters.dateFrom) {
      const fromDate = new Date(filters.dateFrom);
      fromDate.setHours(0, 0, 0, 0);
      if (new Date(txn.date) < fromDate) return false;
    }

    if (filters.dateTo) {
      const toDate = new Date(filters.dateTo);
      toDate.setHours(23, 59, 59, 999);
      if (new Date(txn.date) > toDate) return false;
    }

    if (filters.minAmount && txn.amount < filters.minAmount) return false;
    if (filters.maxAmount && txn.amount > filters.maxAmount) return false;
    return true;
  });
};

// Sort transactions
const sortTransactions = (
  transactions: Transaction[],
  sortOptions: TransactionSortOptions
): Transaction[] => {
  return [...transactions].sort((a, b) => {
    let comparison = 0;
    switch (sortOptions.field) {
      case 'date':
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
        break;
      case 'amount':
        comparison = a.amount - b.amount;
        break;
      case 'type':
        comparison = a.type.localeCompare(b.type);
        break;
    }
    return sortOptions.order === 'asc' ? comparison : -comparison;
  });
};

/**
 * GET /api/transactions
 * Real HTTP Endpoint - Check Network Tab!
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  // Parse query parameters
  const page = parseInt(searchParams.get('page') || '1');
  const pageSize = parseInt(searchParams.get('pageSize') || '10');
  const type = searchParams.get('type') || undefined;
  const status = searchParams.get('status') || undefined;
  const dateFrom = searchParams.get('dateFrom') || undefined;
  const dateTo = searchParams.get('dateTo') || undefined;
  const minAmount = searchParams.get('minAmount')
    ? parseFloat(searchParams.get('minAmount')!)
    : undefined;
  const maxAmount = searchParams.get('maxAmount')
    ? parseFloat(searchParams.get('maxAmount')!)
    : undefined;
  const sortField = (searchParams.get('sortField') || 'date') as 'date' | 'amount' | 'type';
  const sortOrder = (searchParams.get('sortOrder') || 'desc') as 'asc' | 'desc';

  console.log('🚀 [API ENDPOINT] GET /api/transactions');
  console.log(`   📄 Page: ${page}, PageSize: ${pageSize}`);
  console.log(`   🔍 Filters:`, { type, status, dateFrom, dateTo, minAmount, maxAmount });
  console.log(`   📊 Sort:`, { field: sortField, order: sortOrder });

  // Simulate network delay (300-500ms like real API)
  await delay(300 + Math.random() * 200);

  try {
    // Get all transactions from mock data
    let transactions = [...getMockTransactions()];
    const totalBeforeFilter = transactions.length;
    console.log(`   💾 Loaded ${totalBeforeFilter} transactions from server-side store`);

    // 1. Apply filters (server-side)
    const filters: TransactionFilters = {
      type: type as any,
      status: status as any,
      dateFrom,
      dateTo,
      minAmount,
      maxAmount,
    };
    transactions = filterTransactions(transactions, filters);
    console.log(`   ✅ After filters: ${transactions.length}/${totalBeforeFilter} transactions`);

    // 2. Apply sorting (server-side)
    transactions = sortTransactions(transactions, {
      field: sortField,
      order: sortOrder,
    });

    // DEBUG: Log first 3 transactions after sorting
    if (sortField === 'date') {
      console.log('   🔍 Top 3 transactions after sort (date desc):');
      transactions.slice(0, 3).forEach((txn, idx) => {
        console.log(`      ${idx + 1}. ${txn.id.substring(0, 20)}... | ${txn.date} | ${new Date(txn.date).toLocaleString()}`);
      });
    }

    // 3. Paginate - RETURN ONLY REQUESTED PAGE
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedData = transactions.slice(startIndex, endIndex);
    const totalPages = Math.ceil(transactions.length / pageSize);

    console.log(`   📦 Returning ${paginatedData.length} items for page ${page}/${totalPages}`);

    // Return response
    return NextResponse.json({
      success: true,
      data: paginatedData,
      pagination: {
        page,
        pageSize,
        total: transactions.length,
        totalPages,
      },
      message: `Page ${page} fetched successfully`,
    });
  } catch (error) {
    console.error('❌ [API ERROR]:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch transactions',
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/transactions
 * Create a new transaction
 */
export async function POST(request: NextRequest) {
  console.log('📝 [API ENDPOINT] POST /api/transactions');

  // Simulate network delay
  await delay(200 + Math.random() * 100);

  try {
    const body: TransactionFormData = await request.json();
    console.log('   📄 Transaction data:', body);

    // Validate required fields
    if (!body.type || !body.amount || !body.description) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields: type, amount, description',
        },
        { status: 400 }
      );
    }

    // Create new transaction
    const now = new Date();
    const newTransaction: Transaction = {
      id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...body,
      date: now.toISOString(),
      status: 'completed',
      userId: MOCK_USER.id,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    };

    console.log(`   🆕 NEW Transaction timestamp: ${newTransaction.date} (${now.toLocaleString()})`);

    // Add to mock data (this will persist in server memory)
    addMockTransactionToData(newTransaction);

    console.log(`   ✅ Transaction created: ${newTransaction.id}`);

    return NextResponse.json(
      {
        success: true,
        data: newTransaction,
        message: 'Transaction created successfully',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('❌ [API ERROR] Failed to create transaction:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create transaction',
      },
      { status: 500 }
    );
  }
}
