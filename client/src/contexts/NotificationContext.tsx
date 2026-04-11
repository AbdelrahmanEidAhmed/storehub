import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { mockSocket, PurchaseNotification } from '../services/socket';

export interface NotificationContextType {
  notifications: PurchaseNotification[];
  unreadCount: number;
  addNotification: (notification: PurchaseNotification) => void;
  markAsRead: (notificationId: string) => void;
  clearNotifications: () => void;
  isConnected: boolean;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<PurchaseNotification[]>([]);
  const [isConnected, setIsConnected] = useState(false);

  // Initialize socket connection
  useEffect(() => {
    mockSocket.connect();
    setIsConnected(mockSocket.isSocketConnected());

    // Listen for purchase notifications
    const handlePurchaseNotification = (notification: PurchaseNotification) => {
      setNotifications((prev) => [notification, ...prev]);
    };

    mockSocket.on('purchase_notification', handlePurchaseNotification);
    mockSocket.on('connect', () => setIsConnected(true));
    mockSocket.on('disconnect', () => setIsConnected(false));

    return () => {
      mockSocket.off('purchase_notification', handlePurchaseNotification);
      mockSocket.off('connect', () => setIsConnected(true));
      mockSocket.off('disconnect', () => setIsConnected(false));
    };
  }, []);

  const addNotification = (notification: PurchaseNotification) => {
    setNotifications((prev) => [notification, ...prev]);
  };

  const markAsRead = (notificationId: string) => {
    // In a real app, this would update the backend
    // For now, we just track in local state
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.length;

  const value: NotificationContextType = {
    notifications,
    unreadCount,
    addNotification,
    markAsRead,
    clearNotifications,
    isConnected,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
