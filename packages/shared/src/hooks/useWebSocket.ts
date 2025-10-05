'use client';

/**
 * useWebSocket Hook
 * React Hook برای استفاده راحت از WebSocket
 */

import { useEffect, useState, useCallback, useRef } from 'react';
import {
  WebSocketService,
  WebSocketEvent,
  getWebSocketService,
} from '../services/websocket.service';

export interface UseWebSocketOptions {
  url: string;
  autoConnect?: boolean;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
}

export interface UseWebSocketReturn {
  status: 'connected' | 'connecting' | 'disconnected';
  connect: () => void;
  disconnect: () => void;
  send: <T = any>(event: WebSocketEvent, data: T) => void;
  on: <T = any>(event: WebSocketEvent, handler: (data: T) => void) => () => void;
}

/**
 * useWebSocket Hook
 * مدیریت WebSocket connection در React components
 */
export const useWebSocket = (options: UseWebSocketOptions): UseWebSocketReturn => {
  const [status, setStatus] = useState<'connected' | 'connecting' | 'disconnected'>('disconnected');
  const wsRef = useRef<WebSocketService | null>(null);

  // Initialize WebSocket service
  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      wsRef.current = getWebSocketService({
        url: options.url,
        reconnectInterval: options.reconnectInterval,
        maxReconnectAttempts: options.maxReconnectAttempts,
      });

      // Subscribe to connection status
      const unsubscribe = wsRef.current.on('connection:status', (data: any) => {
        setStatus(data.status);
      });

      // Auto-connect if enabled
      if (options.autoConnect !== false) {
        wsRef.current.connect();
      }

      return () => {
        unsubscribe();
        if (wsRef.current) {
          wsRef.current.disconnect();
        }
      };
    } catch (error) {
      console.error('Failed to initialize WebSocket:', error);
    }
  }, [options.url, options.autoConnect, options.reconnectInterval, options.maxReconnectAttempts]);

  const connect = useCallback(() => {
    wsRef.current?.connect();
  }, []);

  const disconnect = useCallback(() => {
    wsRef.current?.disconnect();
  }, []);

  const send = useCallback(<T = any>(event: WebSocketEvent, data: T) => {
    wsRef.current?.send(event, data);
  }, []);

  const on = useCallback(<T = any>(event: WebSocketEvent, handler: (data: T) => void) => {
    if (!wsRef.current) {
      return () => {};
    }
    return wsRef.current.on(event, handler);
  }, []);

  return {
    status,
    connect,
    disconnect,
    send,
    on,
  };
};
