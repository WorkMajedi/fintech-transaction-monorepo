/**
 * Transaction Update API Endpoint
 * PUT /api/transactions/[id]
 */

import { NextRequest, NextResponse } from 'next/server';
import { updateMockTransaction } from '@fintech/shared';

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * PUT /api/transactions/:id
 * Update a transaction
 */
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;

  console.log(`🔄 [API ENDPOINT] PUT /api/transactions/${id}`);

  // Simulate network delay
  await delay(200 + Math.random() * 100);

  try {
    const body = await request.json();
    console.log(`   📝 Update data:`, body);

    // Validate required fields
    if (!body.type || !body.amount || !body.description || !body.status) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields',
        },
        { status: 400 }
      );
    }

    // Update transaction in mock data
    const updatedTransaction = {
      type: body.type,
      amount: parseFloat(body.amount),
      description: body.description,
      status: body.status,
      category: body.category || 'Other',
      updatedAt: new Date().toISOString(),
    };

    updateMockTransaction(id, updatedTransaction);

    console.log(`   ✅ Transaction ${id} updated successfully`);

    return NextResponse.json({
      success: true,
      data: {
        id,
        ...updatedTransaction,
      },
      message: 'Transaction updated successfully',
    });
  } catch (error) {
    console.error(`❌ [API ERROR] Failed to update transaction ${id}:`, error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update transaction',
      },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/transactions/:id
 * Delete a transaction (bonus feature)
 */
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;

  console.log(`🗑️ [API ENDPOINT] DELETE /api/transactions/${id}`);

  await delay(200);

  // TODO: Implement delete functionality
  return NextResponse.json({
    success: true,
    message: 'Delete feature coming soon',
  });
}
