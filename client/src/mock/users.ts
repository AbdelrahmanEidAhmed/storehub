// Mock users data for StoreHub
// Format: .NET-compatible envelope { success: true, data: [...], message: "" }

export interface User {
  id: string;
  email: string;
  password: string; // Mock only - never store plain passwords in real app
  name: string;
  role: 'admin' | 'vendor' | 'customer';
  token: string; // Mock JWT token
  status: 'approved' | 'pending' | 'rejected';
  permissions?: {
    canPostProducts: boolean;
    canUpdatePricing: boolean;
    canDeleteProducts: boolean;
    canViewAnalytics: boolean;
  };
}

export const mockUsers: User[] = [
  // Admin User
  {
    id: 'admin-001',
    email: 'admin@storehub.local',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbi0wMDEiLCJlbWFpbCI6ImFkbWluQHN0b3JlaHViLmxvY2FsIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNjEyMzAwMDAwfQ.admin_token_signature',
    status: 'approved',
  },

  // Vendor Users
  {
    id: 'vendor-001',
    email: 'vendor1@storehub.local',
    password: 'vendor123',
    name: 'TechHub Electronics',
    role: 'vendor',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ2ZW5kb3ItMDAxIiwiZW1haWwiOiJ2ZW5kb3IxQHN0b3JlaHViLmxvY2FsIiwicm9sZSI6InZlbmRvciIsImlhdCI6MTYxMjMwMDAwMH0.vendor1_token_signature',
    status: 'approved',
    permissions: {
      canPostProducts: true,
      canUpdatePricing: true,
      canDeleteProducts: true,
      canViewAnalytics: true,
    },
  },
  {
    id: 'vendor-002',
    email: 'vendor2@storehub.local',
    password: 'vendor123',
    name: 'ElectroMart',
    role: 'vendor',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ2ZW5kb3ItMDAyIiwiZW1haWwiOiJ2ZW5kb3IyQHN0b3JlaHViLmxvY2FsIiwicm9sZSI6InZlbmRvciIsImlhdCI6MTYxMjMwMDAwMH0.vendor2_token_signature',
    status: 'approved',
    permissions: {
      canPostProducts: true,
      canUpdatePricing: true,
      canDeleteProducts: true,
      canViewAnalytics: true,
    },
  },
  {
    id: 'vendor-003',
    email: 'vendor3@storehub.local',
    password: 'vendor123',
    name: 'MobileWorld',
    role: 'vendor',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ2ZW5kb3ItMDAzIiwiZW1haWwiOiJ2ZW5kb3IzQHN0b3JlaHViLmxvY2FsIiwicm9sZSI6InZlbmRvciIsImlhdCI6MTYxMjMwMDAwMH0.vendor3_token_signature',
    status: 'pending',
    permissions: {
      canPostProducts: false,
      canUpdatePricing: false,
      canDeleteProducts: false,
      canViewAnalytics: false,
    },
  },

  // Customer Users
  {
    id: 'customer-001',
    email: 'customer1@storehub.local',
    password: 'customer123',
    name: 'Ahmed Hassan',
    role: 'customer',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjdXN0b21lci0wMDEiLCJlbWFpbCI6ImN1c3RvbWVyMUBzdG9yZWh1Yi5sb2NhbCIsInJvbGUiOiJjdXN0b21lciIsImlhdCI6MTYxMjMwMDAwMH0.customer1_token_signature',
    status: 'approved',
  },
  {
    id: 'customer-002',
    email: 'customer2@storehub.local',
    password: 'customer123',
    name: 'Fatima Ali',
    role: 'customer',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjdXN0b21lci0wMDIiLCJlbWFpbCI6ImN1c3RvbWVyMkBzdG9yZWh1Yi5sb2NhbCIsInJvbGUiOiJjdXN0b21lciIsImlhdCI6MTYxMjMwMDAwMH0.customer2_token_signature',
    status: 'approved',
  },
];

export const getUsersResponse = {
  success: true,
  data: mockUsers,
  message: '',
};
