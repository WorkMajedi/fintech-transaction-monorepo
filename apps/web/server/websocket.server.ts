/**
 * WebSocket Server
 * Production-ready WebSocket server برای real-time updates
 */

import { WebSocketServer, WebSocket } from 'ws';
import { getMockTransactions, generateMockTransactionWithDate, MOCK_USER } from '@fintech/shared';

interface WebSocketMessage<T = any> {
  event: string;
  data: T;
  timestamp: number;
}

/**
 * Create WebSocket Server
 */
export const createWebSocketServer = (port: number = 3001) => {
  const wss = new WebSocketServer({ port });

  console.log(`🚀 [WebSocket Server] Started on ws://localhost:${port}`);

  wss.on('connection', (ws: WebSocket) => {
    console.log('✅ [WebSocket Server] Client connected');

    // Send welcome message
    sendMessage(ws, 'connection:status', {
      status: 'connected',
      message: 'Welcome to Transaction Dashboard WebSocket',
    });

    // Handle incoming messages
    ws.on('message', (data: Buffer) => {
      try {
        const message: WebSocketMessage = JSON.parse(data.toString());
        console.log('📥 [WebSocket Server] Received:', message.event, message.data);

        // Handle ping/pong for heartbeat
        if (message.event === 'connection:status' && message.data.type === 'ping') {
          sendMessage(ws, 'connection:status', { type: 'pong' });
        }
      } catch (error) {
        console.error('❌ [WebSocket Server] Error parsing message:', error);
      }
    });

    // Handle disconnection
    ws.on('close', () => {
      console.log('🔌 [WebSocket Server] Client disconnected');
    });

    // Handle errors
    ws.on('error', (error) => {
      console.error('❌ [WebSocket Server] Error:', error);
    });

    // Start sending real-time updates
    startRealTimeUpdates(ws);
  });

  return wss;
};

/**
 * Send message to client
 */
const sendMessage = (ws: WebSocket, event: string, data: any) => {
  if (ws.readyState === WebSocket.OPEN) {
    const message: WebSocketMessage = {
      event,
      data,
      timestamp: Date.now(),
    };
    ws.send(JSON.stringify(message));
    console.log('📤 [WebSocket Server] Sent:', event, data);
  }
};

/**
 * Start sending real-time transaction updates
 */
const startRealTimeUpdates = (ws: WebSocket) => {
  // Send new transaction every 30 seconds (as per requirements)
  const interval = setInterval(() => {
    if (ws.readyState !== WebSocket.OPEN) {
      clearInterval(interval);
      return;
    }

    // Generate new transaction
    const newTransaction = generateMockTransactionWithDate(MOCK_USER.id, 0);

    // Send to client
    sendMessage(ws, 'transaction:new', {
      transaction: newTransaction,
      message: 'New transaction received',
    });

    console.log('🆕 [WebSocket Server] Sent new transaction:', newTransaction.id);
  }, 30000); // 30 seconds

  // Also simulate random transaction updates
  const updateInterval = setInterval(() => {
    if (ws.readyState !== WebSocket.OPEN) {
      clearInterval(updateInterval);
      return;
    }

    const transactions = getMockTransactions();
    if (transactions.length > 0) {
      const randomTransaction = transactions[Math.floor(Math.random() * transactions.length)];

      // Simulate status update (pending -> completed)
      if (randomTransaction.status === 'pending') {
        sendMessage(ws, 'transaction:update', {
          transactionId: randomTransaction.id,
          status: 'completed',
          message: 'Transaction completed',
        });

        console.log('🔄 [WebSocket Server] Sent transaction update:', randomTransaction.id);
      }
    }
  }, 45000); // 45 seconds

  // Cleanup on disconnect
  ws.on('close', () => {
    clearInterval(interval);
    clearInterval(updateInterval);
  });
};

/**
 * Start WebSocket Server (if running standalone)
 */
if (require.main === module) {
  createWebSocketServer(3001);
}
