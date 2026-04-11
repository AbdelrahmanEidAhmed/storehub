// Mock orders data for StoreHub
// Format: .NET-compatible envelope { success: true, data: [...], message: "" }

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  vendorId: string;
  vendorName: string;
  productId: string;
  productTitle: string;
  quantity: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  totalPrice: number; // EGP
  createdAt: string;
  updatedAt: string;
}

export const mockOrders: Order[] = [
  {
    id: 'order-001',
    customerId: 'customer-001',
    customerName: 'Ahmed Hassan',
    vendorId: 'vendor-001',
    vendorName: 'TechHub Electronics',
    productId: 'prod-001',
    productTitle: 'Dell XPS 13 Plus - Ultra-Portable Laptop',
    quantity: 1,
    status: 'delivered',
    totalPrice: 45000,
    createdAt: '2026-03-20',
    updatedAt: '2026-03-28',
  },
  {
    id: 'order-002',
    customerId: 'customer-002',
    customerName: 'Fatima Ali',
    vendorId: 'vendor-001',
    vendorName: 'TechHub Electronics',
    productId: 'prod-004',
    productTitle: 'iPhone 15 Pro Max - 256GB',
    quantity: 1,
    status: 'delivered',
    totalPrice: 48000,
    createdAt: '2026-03-25',
    updatedAt: '2026-04-02',
  },
  {
    id: 'order-003',
    customerId: 'customer-001',
    customerName: 'Ahmed Hassan',
    vendorId: 'vendor-002',
    vendorName: 'ElectroMart',
    productId: 'prod-005',
    productTitle: 'Samsung Galaxy S24 Ultra - 512GB',
    quantity: 1,
    status: 'shipped',
    totalPrice: 42000,
    createdAt: '2026-04-01',
    updatedAt: '2026-04-08',
  },
  {
    id: 'order-004',
    customerId: 'customer-002',
    customerName: 'Fatima Ali',
    vendorId: 'vendor-001',
    vendorName: 'TechHub Electronics',
    productId: 'prod-008',
    productTitle: 'Sony WH-1000XM5 - Wireless Headphones',
    quantity: 2,
    status: 'confirmed',
    totalPrice: 24000,
    createdAt: '2026-04-05',
    updatedAt: '2026-04-06',
  },
  {
    id: 'order-005',
    customerId: 'customer-001',
    customerName: 'Ahmed Hassan',
    vendorId: 'vendor-003',
    vendorName: 'MobileWorld',
    productId: 'prod-015',
    productTitle: 'Apple Watch Series 9 - 45mm',
    quantity: 1,
    status: 'pending',
    totalPrice: 15000,
    createdAt: '2026-04-07',
    updatedAt: '2026-04-07',
  },
  {
    id: 'order-006',
    customerId: 'customer-002',
    customerName: 'Fatima Ali',
    vendorId: 'vendor-002',
    vendorName: 'ElectroMart',
    productId: 'prod-012',
    productTitle: 'Samsung 990 Pro SSD - 2TB',
    quantity: 1,
    status: 'delivered',
    totalPrice: 8000,
    createdAt: '2026-03-15',
    updatedAt: '2026-03-22',
  },
  {
    id: 'order-007',
    customerId: 'customer-001',
    customerName: 'Ahmed Hassan',
    vendorId: 'vendor-001',
    vendorName: 'TechHub Electronics',
    productId: 'prod-009',
    productTitle: 'Apple AirPods Pro (2nd Generation)',
    quantity: 1,
    status: 'delivered',
    totalPrice: 8500,
    createdAt: '2026-03-10',
    updatedAt: '2026-03-18',
  },
  {
    id: 'order-008',
    customerId: 'customer-002',
    customerName: 'Fatima Ali',
    vendorId: 'vendor-003',
    vendorName: 'MobileWorld',
    productId: 'prod-018',
    productTitle: 'iPad Pro 12.9-inch (M2)',
    quantity: 1,
    status: 'shipped',
    totalPrice: 35000,
    createdAt: '2026-04-03',
    updatedAt: '2026-04-09',
  },
  {
    id: 'order-009',
    customerId: 'customer-001',
    customerName: 'Ahmed Hassan',
    vendorId: 'vendor-002',
    vendorName: 'ElectroMart',
    productId: 'prod-013',
    productTitle: 'Western Digital My Passport - 4TB',
    quantity: 1,
    status: 'confirmed',
    totalPrice: 4500,
    createdAt: '2026-04-06',
    updatedAt: '2026-04-07',
  },
  {
    id: 'order-010',
    customerId: 'customer-002',
    customerName: 'Fatima Ali',
    vendorId: 'vendor-001',
    vendorName: 'TechHub Electronics',
    productId: 'prod-002',
    productTitle: 'MacBook Air M2 - 13-inch',
    quantity: 1,
    status: 'pending',
    totalPrice: 52000,
    createdAt: '2026-04-08',
    updatedAt: '2026-04-08',
  },
];

export const getOrdersResponse = {
  success: true,
  data: mockOrders,
  message: '',
};
