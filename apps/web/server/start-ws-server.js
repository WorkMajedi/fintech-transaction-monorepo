/**
 * Start WebSocket Server
 * این فایل WebSocket server رو start میکنه
 */

const { createWebSocketServer } = require('./websocket.server.ts');

console.log('🚀 Starting WebSocket Server...');

try {
  createWebSocketServer(3001);
  console.log('✅ WebSocket Server is running on ws://localhost:3001');
} catch (error) {
  console.error('❌ Failed to start WebSocket Server:', error);
  process.exit(1);
}
