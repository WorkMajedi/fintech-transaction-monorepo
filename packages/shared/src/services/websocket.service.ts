/**
 * WebSocket Service
 * Production-ready WebSocket client با:
 * - Auto-reconnection
 * - Heartbeat/ping-pong
 * - Event-based architecture
 * - TypeScript typed
 * - Error handling
 */

export type WebSocketEvent = 'transaction:new' | 'transaction:update' | 'connection:status';

export interface WebSocketMessage<T = any> {
  event: WebSocketEvent;
  data: T;
  timestamp: number;
}

export interface WebSocketConfig {
  url: string;
  reconnectInterval?: number;
  heartbeatInterval?: number;
  maxReconnectAttempts?: number;
}

type EventHandler<T = any> = (data: T) => void;

/**
 * WebSocket Service Class
 * مدیریت کامل WebSocket connection
 */
export class WebSocketService {
  private ws: WebSocket | null = null;
  private config: Required<WebSocketConfig>;
  private eventHandlers: Map<WebSocketEvent, Set<EventHandler>> = new Map();
  private reconnectAttempts = 0;
  private reconnectTimeout: NodeJS.Timeout | null = null;
  private heartbeatTimeout: NodeJS.Timeout | null = null;
  private isConnecting = false;
  private isIntentionallyClosed = false;

  constructor(config: WebSocketConfig) {
    this.config = {
      url: config.url,
      reconnectInterval: config.reconnectInterval || 3000,
      heartbeatInterval: config.heartbeatInterval || 30000,
      maxReconnectAttempts: config.maxReconnectAttempts || 5,
    };
  }

  /**
   * Connect to WebSocket server
   */
  public connect(): void {
    if (this.ws?.readyState === WebSocket.OPEN || this.isConnecting) {
      console.log('🔌 [WebSocket] Already connected or connecting');
      return;
    }

    this.isConnecting = true;
    this.isIntentionallyClosed = false;

    try {
      console.log(`🔌 [WebSocket] Connecting to ${this.config.url}...`);
      this.ws = new WebSocket(this.config.url);

      this.ws.onopen = this.handleOpen.bind(this);
      this.ws.onclose = this.handleClose.bind(this);
      this.ws.onerror = this.handleError.bind(this);
      this.ws.onmessage = this.handleMessage.bind(this);
    } catch (error) {
      console.error('❌ [WebSocket] Connection error:', error);
      this.isConnecting = false;
      this.scheduleReconnect();
    }
  }

  /**
   * Disconnect from WebSocket server
   */
  public disconnect(): void {
    console.log('🔌 [WebSocket] Disconnecting...');
    this.isIntentionallyClosed = true;
    this.clearTimers();

    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  /**
   * Subscribe to WebSocket events
   */
  public on<T = any>(event: WebSocketEvent, handler: EventHandler<T>): () => void {
    if (!this.eventHandlers.has(event)) {
      this.eventHandlers.set(event, new Set());
    }

    this.eventHandlers.get(event)!.add(handler);

    // Return unsubscribe function
    return () => {
      this.off(event, handler);
    };
  }

  /**
   * Unsubscribe from WebSocket events
   */
  public off(event: WebSocketEvent, handler: EventHandler): void {
    const handlers = this.eventHandlers.get(event);
    if (handlers) {
      handlers.delete(handler);
    }
  }

  /**
   * Send message to WebSocket server
   */
  public send<T = any>(event: WebSocketEvent, data: T): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      const message: WebSocketMessage<T> = {
        event,
        data,
        timestamp: Date.now(),
      };
      this.ws.send(JSON.stringify(message));
      console.log('📤 [WebSocket] Sent:', event, data);
    } else {
      console.warn('⚠️ [WebSocket] Cannot send - not connected');
    }
  }

  /**
   * Get connection status
   */
  public getStatus(): 'connected' | 'connecting' | 'disconnected' {
    if (this.ws?.readyState === WebSocket.OPEN) return 'connected';
    if (this.isConnecting) return 'connecting';
    return 'disconnected';
  }

  // ===== Private Methods =====

  private handleOpen(): void {
    console.log('✅ [WebSocket] Connected successfully');
    this.isConnecting = false;
    this.reconnectAttempts = 0;
    this.startHeartbeat();
    this.emit('connection:status', { status: 'connected' });
  }

  private handleClose(event: CloseEvent): void {
    console.log('🔌 [WebSocket] Connection closed:', event.code, event.reason);
    this.isConnecting = false;
    this.clearTimers();
    this.emit('connection:status', { status: 'disconnected' });

    if (!this.isIntentionallyClosed) {
      this.scheduleReconnect();
    }
  }

  private handleError(error: Event): void {
    console.error('❌ [WebSocket] Error:', error);
    this.isConnecting = false;
  }

  private handleMessage(event: MessageEvent): void {
    try {
      const message: WebSocketMessage = JSON.parse(event.data);
      console.log('📥 [WebSocket] Received:', message.event, message.data);
      this.emit(message.event, message.data);
    } catch (error) {
      console.error('❌ [WebSocket] Failed to parse message:', error);
    }
  }

  private emit(event: WebSocketEvent, data: any): void {
    const handlers = this.eventHandlers.get(event);
    if (handlers) {
      handlers.forEach((handler) => handler(data));
    }
  }

  private scheduleReconnect(): void {
    if (this.reconnectAttempts >= this.config.maxReconnectAttempts) {
      console.error(
        `❌ [WebSocket] Max reconnect attempts (${this.config.maxReconnectAttempts}) reached`
      );
      return;
    }

    this.reconnectAttempts++;
    const delay = this.config.reconnectInterval * this.reconnectAttempts;

    console.log(
      `🔄 [WebSocket] Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts}/${this.config.maxReconnectAttempts})`
    );

    this.reconnectTimeout = setTimeout(() => {
      this.connect();
    }, delay);
  }

  private startHeartbeat(): void {
    this.heartbeatTimeout = setInterval(() => {
      if (this.ws?.readyState === WebSocket.OPEN) {
        this.send('connection:status', { type: 'ping' });
      }
    }, this.config.heartbeatInterval);
  }

  private clearTimers(): void {
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout);
      this.reconnectTimeout = null;
    }

    if (this.heartbeatTimeout) {
      clearInterval(this.heartbeatTimeout);
      this.heartbeatTimeout = null;
    }
  }
}

/**
 * Create WebSocket instance (Singleton)
 */
let wsInstance: WebSocketService | null = null;

export const getWebSocketService = (config?: WebSocketConfig): WebSocketService => {
  if (!wsInstance && config) {
    wsInstance = new WebSocketService(config);
  }

  if (!wsInstance) {
    throw new Error('WebSocket service not initialized. Provide config on first call.');
  }

  return wsInstance;
};
