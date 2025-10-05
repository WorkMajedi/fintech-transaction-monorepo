/**
 * Real API Endpoint for Analytics
 * Reads from the same server in-memory data that transactions use
 */

import { NextRequest, NextResponse } from 'next/server';
import { getMockTransactions, TransactionAnalytics } from '@fintech/shared';

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * GET /api/analytics
 * Calculate analytics from server in-memory data
 */
export async function GET(request: NextRequest) {
  console.log('📊 [API ENDPOINT] GET /api/analytics');

  // Simulate network delay
  await delay(100 + Math.random() * 100);

  try {
    // Use the same getMockTransactions that transactions endpoint uses
    const completedTransactions = getMockTransactions().filter((txn) => txn.status === 'completed');

    const totalDeposits = completedTransactions
      .filter((txn) => txn.type === 'deposit')
      .reduce((sum, txn) => sum + txn.amount, 0);

    const totalWithdrawals = completedTransactions
      .filter((txn) => txn.type === 'withdrawal')
      .reduce((sum, txn) => sum + txn.amount, 0);

    const balance = totalDeposits - totalWithdrawals;
    const transactionCount = completedTransactions.length;
    const averageTransaction =
      transactionCount > 0
        ? completedTransactions.reduce((sum, txn) => sum + txn.amount, 0) / transactionCount
        : 0;

    const analytics: TransactionAnalytics = {
      totalDeposits,
      totalWithdrawals,
      balance,
      transactionCount,
      averageTransaction,
    };

    console.log('   ✅ Analytics calculated:', {
      transactions: completedTransactions.length,
      deposits: totalDeposits,
      withdrawals: totalWithdrawals,
      balance,
      avg: averageTransaction.toFixed(2),
    });

    return NextResponse.json({
      success: true,
      data: analytics,
      message: 'Analytics fetched successfully',
    });
  } catch (error) {
    console.error('❌ [API ERROR] Failed to fetch analytics:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch analytics',
      },
      { status: 500 }
    );
  }
}
