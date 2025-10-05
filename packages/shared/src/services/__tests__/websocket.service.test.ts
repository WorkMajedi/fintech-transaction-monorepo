/**
 * WebSocket Service Tests
 */

import { WebSocketService } from '../websocket.service';

// Mock CloseEvent for Node.js environment
class MockCloseEvent extends Event {
  public code: number;
  public reason: string;
  public wasClean: boolean;

  constructor(type: string, eventInitDict?: { code?: number; reason?: string; wasClean?: boolean }) {
    super(type);
    this.code = eventInitDict?.code || 1000;
    this.reason = eventInitDict?.reason || '';
    this.wasClean = eventInitDict?.wasClean !== false;
  }
}

// Add CloseEvent to global
(global as any).CloseEvent = MockCloseEvent;

// Mock WebSocket
class MockWebSocket {
  public readyState = WebSocket.CONNECTING;
  public onopen: ((event: Event) => void) | null = null;
  public onclose: ((event: CloseEvent) => void) | null = null;
  public onerror: ((event: Event) => void) | null = null;
  public onmessage: ((event: MessageEvent) => void) | null = null;

  constructor(public url: string) {
    // Simulate connection after a delay
    setTimeout(() => {
      this.readyState = WebSocket.OPEN;
      if (this.onopen) {
        this.onopen(new Event('open'));
      }
    }, 10);
  }

  send(data: string) {
    // Mock send
  }

  close() {
    this.readyState = WebSocket.CLOSED;
    if (this.onclose) {
      this.onclose(new CloseEvent('close', { code: 1000, reason: 'Normal closure' }));
    }
  }
}

// Replace global WebSocket
(global as any).WebSocket = MockWebSocket;
// Add WebSocket constants
(global as any).WebSocket.CONNECTING = 0;
(global as any).WebSocket.OPEN = 1;
(global as any).WebSocket.CLOSING = 2;
(global as any).WebSocket.CLOSED = 3;

describe('WebSocketService', () => {
  let wsService: WebSocketService;

  beforeEach(() => {
    wsService = new WebSocketService({
      url: 'ws://localhost:3001',
      reconnectInterval: 100,
      maxReconnectAttempts: 3,
    });
  });

  afterEach(() => {
    wsService.disconnect();
  });

  describe('Connection Management', () => {
    it('should connect to WebSocket server', async () => {
      wsService.connect();

      await new Promise((resolve) => setTimeout(resolve, 50));

      expect(wsService.getStatus()).toBe('connected');
    });

    it('should disconnect from WebSocket server', async () => {
      wsService.connect();
      await new Promise((resolve) => setTimeout(resolve, 50));

      wsService.disconnect();

      expect(wsService.getStatus()).toBe('disconnected');
    });

    it('should not connect if already connected', async () => {
      wsService.connect();
      await new Promise((resolve) => setTimeout(resolve, 50));

      const consoleSpy = jest.spyOn(console, 'log');
      wsService.connect();

      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('Already connected or connecting')
      );

      consoleSpy.mockRestore();
    });
  });

  describe('Event Handling', () => {
    it('should subscribe to events', async () => {
      const handler = jest.fn();

      wsService.on('transaction:new', handler);
      wsService.connect();

      await new Promise((resolve) => setTimeout(resolve, 50));

      // Simulate incoming message
      const mockMessage = {
        event: 'transaction:new',
        data: { id: '123' },
        timestamp: Date.now(),
      };

      if (wsService['ws']?.onmessage) {
        wsService['ws'].onmessage(
          new MessageEvent('message', {
            data: JSON.stringify(mockMessage),
          })
        );
      }

      expect(handler).toHaveBeenCalledWith({ id: '123' });
    });

    it('should unsubscribe from events', async () => {
      const handler = jest.fn();

      const unsubscribe = wsService.on('transaction:new', handler);
      wsService.connect();

      await new Promise((resolve) => setTimeout(resolve, 50));

      unsubscribe();

      // Simulate incoming message
      const mockMessage = {
        event: 'transaction:new',
        data: { id: '123' },
        timestamp: Date.now(),
      };

      if (wsService['ws']?.onmessage) {
        wsService['ws'].onmessage(
          new MessageEvent('message', {
            data: JSON.stringify(mockMessage),
          })
        );
      }

      expect(handler).not.toHaveBeenCalled();
    });

    it('should handle connection status events', async () => {
      const handler = jest.fn();

      wsService.on('connection:status', handler);
      wsService.connect();

      await new Promise((resolve) => setTimeout(resolve, 50));

      expect(handler).toHaveBeenCalledWith({ status: 'connected' });
    });
  });

  describe('Message Sending', () => {
    it('should send messages when connected', async () => {
      wsService.connect();
      await new Promise((resolve) => setTimeout(resolve, 50));

      const sendSpy = jest.spyOn(wsService['ws']!, 'send');

      wsService.send('transaction:new', { test: 'data' });

      // Verify send was called once
      expect(sendSpy).toHaveBeenCalledTimes(1);
      
      // Parse the sent data
      const sentData = JSON.parse(sendSpy.mock.calls[0][0]);
      
      // Verify the structure
      expect(sentData.event).toBe('transaction:new');
      expect(sentData.data).toEqual({ test: 'data' });
      expect(typeof sentData.timestamp).toBe('number');

      sendSpy.mockRestore();
    });

    it('should not send messages when disconnected', () => {
      const consoleSpy = jest.spyOn(console, 'warn');

      wsService.send('transaction:new', { test: 'data' });

      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('Cannot send - not connected')
      );

      consoleSpy.mockRestore();
    });
  });

  describe('Status', () => {
    it('should return correct status', async () => {
      expect(wsService.getStatus()).toBe('disconnected');

      wsService.connect();
      expect(wsService.getStatus()).toBe('connecting');

      await new Promise((resolve) => setTimeout(resolve, 50));
      expect(wsService.getStatus()).toBe('connected');

      wsService.disconnect();
      expect(wsService.getStatus()).toBe('disconnected');
    });
  });
});
