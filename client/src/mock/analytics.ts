// Mock analytics data for StoreHub vendors
// Format: .NET-compatible envelope { success: true, data: [...], message: "" }

export interface MonthlySalesData {
  month: string;
  revenue: number;
  units: number;
}

export interface TopProduct {
  id: string;
  title: string;
  unitsSold: number;
  revenue: number;
}

export interface VendorAnalytics {
  vendorId: string;
  vendorName: string;
  totalSales: number;
  totalRevenue: number;
  totalUnits: number;
  topProducts: TopProduct[];
  monthlySalesChart: MonthlySalesData[];
}

export const mockAnalytics: Record<string, VendorAnalytics> = {
  'vendor-001': {
    vendorId: 'vendor-001',
    vendorName: 'TechHub Electronics',
    totalSales: 8,
    totalRevenue: 197500,
    totalUnits: 11,
    topProducts: [
      {
        id: 'prod-001',
        title: 'Dell XPS 13 Plus - Ultra-Portable Laptop',
        unitsSold: 3,
        revenue: 135000,
      },
      {
        id: 'prod-004',
        title: 'iPhone 15 Pro Max - 256GB',
        unitsSold: 2,
        revenue: 96000,
      },
      {
        id: 'prod-008',
        title: 'Sony WH-1000XM5 - Wireless Headphones',
        unitsSold: 2,
        revenue: 24000,
      },
    ],
    monthlySalesChart: [
      { month: 'Jan', revenue: 15000, units: 1 },
      { month: 'Feb', revenue: 28000, units: 2 },
      { month: 'Mar', revenue: 89500, units: 4 },
      { month: 'Apr', revenue: 65000, units: 4 },
    ],
  },
  'vendor-002': {
    vendorId: 'vendor-002',
    vendorName: 'ElectroMart',
    totalSales: 6,
    totalRevenue: 127500,
    totalUnits: 7,
    topProducts: [
      {
        id: 'prod-005',
        title: 'Samsung Galaxy S24 Ultra - 512GB',
        unitsSold: 1,
        revenue: 42000,
      },
      {
        id: 'prod-012',
        title: 'Samsung 990 Pro SSD - 2TB',
        unitsSold: 1,
        revenue: 8000,
      },
      {
        id: 'prod-013',
        title: 'Western Digital My Passport - 4TB',
        unitsSold: 1,
        revenue: 4500,
      },
    ],
    monthlySalesChart: [
      { month: 'Jan', revenue: 12000, units: 1 },
      { month: 'Feb', revenue: 22000, units: 2 },
      { month: 'Mar', revenue: 56000, units: 2 },
      { month: 'Apr', revenue: 37500, units: 2 },
    ],
  },
  'vendor-003': {
    vendorId: 'vendor-003',
    vendorName: 'MobileWorld',
    totalSales: 3,
    totalRevenue: 63000,
    totalUnits: 3,
    topProducts: [
      {
        id: 'prod-015',
        title: 'Apple Watch Series 9 - 45mm',
        unitsSold: 1,
        revenue: 15000,
      },
      {
        id: 'prod-018',
        title: 'iPad Pro 12.9-inch (M2)',
        unitsSold: 1,
        revenue: 35000,
      },
      {
        id: 'prod-006',
        title: 'Google Pixel 8 Pro - 256GB',
        unitsSold: 1,
        revenue: 38000,
      },
    ],
    monthlySalesChart: [
      { month: 'Jan', revenue: 8000, units: 0 },
      { month: 'Feb', revenue: 15000, units: 1 },
      { month: 'Mar', revenue: 20000, units: 1 },
      { month: 'Apr', revenue: 20000, units: 1 },
    ],
  },
};

export const getAnalyticsResponse = (vendorId: string) => {
  const analytics = mockAnalytics[vendorId];
  return {
    success: true,
    data: analytics || null,
    message: analytics ? '' : 'Vendor not found',
  };
};
