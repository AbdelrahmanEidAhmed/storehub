// ─────────────────────────────────────────────────────────────────
// FUTURE: Replace socket.io-client with ASP.NET Core SignalR
// Step 1: npm uninstall socket.io-client
// Step 2: npm install @microsoft/signalr
// Step 3: Replace this file with a SignalR HubConnection
// Hub URL: http://localhost:5000/hubs/notifications
// Backend NuGet packages needed:
//   - Microsoft.AspNetCore.SignalR
//   - Microsoft.AspNetCore.SignalR.Client
// ─────────────────────────────────────────────────────────────────

// Mock Socket Service for StoreHub
// This service simulates real-time events using a simple event emitter pattern
// Future integration with ASP.NET Core SignalR will replace this implementation

// Simple browser-compatible event emitter
class SimpleEventEmitter {
  private events: { [key: string]: Function[] } = {};

  on(event: string, callback: Function) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }

  off(event: string, callback: Function) {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter((cb) => cb !== callback);
    }
  }

  emit(event: string, ...args: any[]) {
    if (this.events[event]) {
      this.events[event].forEach((callback) => callback(...args));
    }
  }
}

export interface PurchaseNotification {
  id: string;
  type: 'purchase';
  title: string;
  message: string;
  data: {
    orderId: string;
    productId: string;
    customerName: string;
    amount: number;
  };
  timestamp: string;
}

class MockSocketService extends SimpleEventEmitter {
  private isConnected: boolean = false;
  private simulationInterval: NodeJS.Timeout | null = null;
  private mockNotifications: PurchaseNotification[] = [
    {
      id: 'notif-sim-001',
      type: 'purchase',
      title: 'New Purchase Order',
      message: 'Customer purchased a laptop',
      data: {
        orderId: 'order-sim-001',
        productId: 'prod-001',
        customerName: 'Ahmed Hassan',
        amount: 45000,
      },
      timestamp: new Date().toISOString(),
    },
    {
      id: 'notif-sim-002',
      type: 'purchase',
      title: 'New Purchase Order',
      message: 'Customer purchased a smartphone',
      data: {
        orderId: 'order-sim-002',
        productId: 'prod-004',
        customerName: 'Fatima Ali',
        amount: 48000,
      },
      timestamp: new Date().toISOString(),
    },
    {
      id: 'notif-sim-003',
      type: 'purchase',
      title: 'New Purchase Order',
      message: 'Customer purchased headphones',
      data: {
        orderId: 'order-sim-003',
        productId: 'prod-008',
        customerName: 'Karim Samir',
        amount: 12000,
      },
      timestamp: new Date().toISOString(),
    },
  ];

  /**
   * Connect to mock socket service
   * In real implementation, this would connect to SignalR hub
   */
  connect(): void {
    if (this.isConnected) return;

    this.isConnected = true;
    this.emit('connect');

    // Start simulating purchase notifications every 30 seconds
    this.startSimulation();
  }

  /**
   * Disconnect from socket service
   */
  disconnect(): void {
    if (!this.isConnected) return;

    this.isConnected = false;
    this.stopSimulation();
    this.emit('disconnect');
  }

  /**
   * Start simulating purchase notifications
   */
  private startSimulation(): void {
    if (this.simulationInterval) return;

    this.simulationInterval = setInterval(() => {
      if (this.isConnected) {
        const randomNotification = this.mockNotifications[
          Math.floor(Math.random() * this.mockNotifications.length)
        ];
        const notification: PurchaseNotification = {
          ...randomNotification,
          id: `notif-sim-${Date.now()}`,
          timestamp: new Date().toISOString(),
        };
        this.emit('purchase_notification', notification);
      }
    }, 30000); // Emit every 30 seconds
  }

  /**
   * Stop simulating notifications
   */
  private stopSimulation(): void {
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval);
      this.simulationInterval = null;
    }
  }

  /**
   * Check if socket is connected
   */
  isSocketConnected(): boolean {
    return this.isConnected;
  }
}

// Export singleton instance
export const mockSocket = new MockSocketService();

/**
 * Hook to use socket service in components
 * Usage: const socket = useSocket();
 */
export const useSocket = () => {
  return mockSocket;
};

export default mockSocket;
