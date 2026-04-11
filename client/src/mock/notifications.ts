// Mock notifications data for StoreHub
// Format: .NET-compatible envelope { success: true, data: [...], message: "" }

export interface Notification {
  id: string;
  vendorId: string;
  type: 'purchase' | 'approval' | 'system';
  title: string;
  message: string;
  data: {
    orderId?: string;
    productId?: string;
    customerName?: string;
    amount?: number;
  };
  read: boolean;
  createdAt: string;
}

export const mockNotifications: Notification[] = [
  {
    id: 'notif-001',
    vendorId: 'vendor-001',
    type: 'purchase',
    title: 'New Purchase Order',
    message: 'Ahmed Hassan purchased Dell XPS 13 Plus',
    data: {
      orderId: 'order-001',
      productId: 'prod-001',
      customerName: 'Ahmed Hassan',
      amount: 45000,
    },
    read: true,
    createdAt: '2026-03-20T10:30:00Z',
  },
  {
    id: 'notif-002',
    vendorId: 'vendor-001',
    type: 'purchase',
    title: 'New Purchase Order',
    message: 'Fatima Ali purchased iPhone 15 Pro Max',
    data: {
      orderId: 'order-002',
      productId: 'prod-004',
      customerName: 'Fatima Ali',
      amount: 48000,
    },
    read: true,
    createdAt: '2026-03-25T14:15:00Z',
  },
  {
    id: 'notif-003',
    vendorId: 'vendor-001',
    type: 'purchase',
    title: 'New Purchase Order',
    message: 'Ahmed Hassan purchased Sony WH-1000XM5 (Qty: 2)',
    data: {
      orderId: 'order-004',
      productId: 'prod-008',
      customerName: 'Ahmed Hassan',
      amount: 24000,
    },
    read: false,
    createdAt: '2026-04-05T09:45:00Z',
  },
];

export const getNotificationsResponse = {
  success: true,
  data: mockNotifications,
  message: '',
};
