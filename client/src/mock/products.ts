// Mock products data for StoreHub electronics marketplace
// Format: .NET-compatible envelope { success: true, data: [...], message: "" }

export interface Review {
  id: string;
  userId: string;
  username: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  vendorId: string;
  vendorName: string;
  title: string;
  description: string;
  price: number; // EGP
  category: 'Laptops' | 'Mobile Phones' | 'Headphones' | 'Storage Devices' | 'Smartwatches' | 'Tablets';
  images: string[];
  availableUnits: number;
  viewerCount: number;
  averageRating: number;
  reviews: Review[];
  status: 'approved' | 'pending' | 'rejected';
}

export const mockProducts: Product[] = [
  // Laptops
  {
    id: 'prod-001',
    vendorId: 'vendor-001',
    vendorName: 'TechHub Electronics',
    title: 'Dell XPS 13 Plus - Ultra-Portable Laptop',
    description: 'Powerful 13-inch ultrabook with Intel Core i7, 16GB RAM, 512GB SSD. Ideal for professionals and creators.',
    price: 45000,
    category: 'Laptops',
    images: [
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1588872657840-790ff3bde4c0?w=500&h=500&fit=crop',
    ],
    availableUnits: 12,
    viewerCount: 342,
    averageRating: 4.7,
    reviews: [
      {
        id: 'rev-001',
        userId: 'user-001',
        username: 'Ahmed M.',
        rating: 5,
        comment: 'Excellent build quality and performance. Highly recommended!',
        date: '2026-04-05',
      },
      {
        id: 'rev-002',
        userId: 'user-002',
        username: 'Fatima K.',
        rating: 4,
        comment: 'Great laptop, but a bit pricey. Good value for money though.',
        date: '2026-04-03',
      },
    ],
    status: 'approved',
  },
  {
    id: 'prod-002',
    vendorId: 'vendor-001',
    vendorName: 'TechHub Electronics',
    title: 'MacBook Air M2 - 13-inch',
    description: 'Apple MacBook Air with M2 chip, 8GB unified memory, 256GB SSD. Perfect for creative professionals.',
    price: 52000,
    category: 'Laptops',
    images: [
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop',
    ],
    availableUnits: 8,
    viewerCount: 521,
    averageRating: 4.9,
    reviews: [
      {
        id: 'rev-003',
        userId: 'user-003',
        username: 'Karim S.',
        rating: 5,
        comment: 'Best laptop I\'ve ever owned. Smooth performance and beautiful display.',
        date: '2026-04-02',
      },
    ],
    status: 'approved',
  },
  {
    id: 'prod-003',
    vendorId: 'vendor-002',
    vendorName: 'ElectroMart',
    title: 'HP Pavilion 15 - Budget-Friendly Laptop',
    description: 'Reliable 15-inch laptop with Intel Core i5, 8GB RAM, 256GB SSD. Great for everyday computing.',
    price: 18000,
    category: 'Laptops',
    images: [
      'https://images.unsplash.com/photo-1588872657840-790ff3bde4c0?w=500&h=500&fit=crop',
    ],
    availableUnits: 25,
    viewerCount: 189,
    averageRating: 4.2,
    reviews: [],
    status: 'approved',
  },

  // Mobile Phones
  {
    id: 'prod-004',
    vendorId: 'vendor-001',
    vendorName: 'TechHub Electronics',
    title: 'iPhone 15 Pro Max - 256GB',
    description: 'Latest Apple flagship with A17 Pro chip, ProMotion display, and advanced camera system.',
    price: 48000,
    category: 'Mobile Phones',
    images: [
      'https://images.unsplash.com/photo-1592286927505-1def25115558?w=500&h=500&fit=crop',
    ],
    availableUnits: 15,
    viewerCount: 1250,
    averageRating: 4.8,
    reviews: [
      {
        id: 'rev-004',
        userId: 'user-004',
        username: 'Noor A.',
        rating: 5,
        comment: 'Amazing phone! Camera quality is outstanding.',
        date: '2026-04-04',
      },
    ],
    status: 'approved',
  },
  {
    id: 'prod-005',
    vendorId: 'vendor-002',
    vendorName: 'ElectroMart',
    title: 'Samsung Galaxy S24 Ultra - 512GB',
    description: 'Flagship Android phone with Snapdragon 8 Gen 3, AMOLED display, and 200MP camera.',
    price: 42000,
    category: 'Mobile Phones',
    images: [
      'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=500&h=500&fit=crop',
    ],
    availableUnits: 20,
    viewerCount: 892,
    averageRating: 4.6,
    reviews: [
      {
        id: 'rev-005',
        userId: 'user-005',
        username: 'Hassan M.',
        rating: 4,
        comment: 'Great phone with excellent display. Battery life could be better.',
        date: '2026-04-01',
      },
    ],
    status: 'approved',
  },
  {
    id: 'prod-006',
    vendorId: 'vendor-003',
    vendorName: 'MobileWorld',
    title: 'Google Pixel 8 Pro - 256GB',
    description: 'Google\'s flagship with Tensor G3 chip, exceptional AI features, and pure Android experience.',
    price: 38000,
    category: 'Mobile Phones',
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop',
    ],
    availableUnits: 18,
    viewerCount: 654,
    averageRating: 4.7,
    reviews: [],
    status: 'approved',
  },
  {
    id: 'prod-007',
    vendorId: 'vendor-002',
    vendorName: 'ElectroMart',
    title: 'OnePlus 12 - 256GB',
    description: 'Fast and smooth Android phone with Snapdragon 8 Gen 3, 120Hz display, and clean OxygenOS.',
    price: 28000,
    category: 'Mobile Phones',
    images: [
      'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=500&h=500&fit=crop',
    ],
    availableUnits: 30,
    viewerCount: 421,
    averageRating: 4.5,
    reviews: [],
    status: 'approved',
  },

  // Headphones
  {
    id: 'prod-008',
    vendorId: 'vendor-001',
    vendorName: 'TechHub Electronics',
    title: 'Sony WH-1000XM5 - Wireless Headphones',
    description: 'Premium noise-canceling wireless headphones with exceptional sound quality and 30-hour battery life.',
    price: 12000,
    category: 'Headphones',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    ],
    availableUnits: 22,
    viewerCount: 756,
    averageRating: 4.8,
    reviews: [
      {
        id: 'rev-006',
        userId: 'user-006',
        username: 'Layla H.',
        rating: 5,
        comment: 'Best headphones I\'ve ever used. Noise cancellation is incredible.',
        date: '2026-03-30',
      },
    ],
    status: 'approved',
  },
  {
    id: 'prod-009',
    vendorId: 'vendor-002',
    vendorName: 'ElectroMart',
    title: 'Apple AirPods Pro (2nd Generation)',
    description: 'Premium wireless earbuds with active noise cancellation, spatial audio, and seamless Apple integration.',
    price: 8500,
    category: 'Headphones',
    images: [
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop',
    ],
    availableUnits: 35,
    viewerCount: 923,
    averageRating: 4.7,
    reviews: [],
    status: 'approved',
  },
  {
    id: 'prod-010',
    vendorId: 'vendor-003',
    vendorName: 'MobileWorld',
    title: 'Bose QuietComfort 45 - Headphones',
    description: 'Legendary noise-canceling headphones with comfort-first design and excellent battery life.',
    price: 9500,
    category: 'Headphones',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    ],
    availableUnits: 18,
    viewerCount: 445,
    averageRating: 4.6,
    reviews: [],
    status: 'approved',
  },
  {
    id: 'prod-011',
    vendorId: 'vendor-001',
    vendorName: 'TechHub Electronics',
    title: 'JBL Flip 6 - Portable Speaker',
    description: 'Compact waterproof Bluetooth speaker with powerful sound and 12-hour battery life.',
    price: 3500,
    category: 'Headphones',
    images: [
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop',
    ],
    availableUnits: 50,
    viewerCount: 234,
    averageRating: 4.4,
    reviews: [],
    status: 'approved',
  },

  // Storage Devices
  {
    id: 'prod-012',
    vendorId: 'vendor-002',
    vendorName: 'ElectroMart',
    title: 'Samsung 990 Pro SSD - 2TB',
    description: 'Ultra-fast NVMe SSD with PCIe 4.0, perfect for gaming and content creation.',
    price: 8000,
    category: 'Storage Devices',
    images: [
      'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500&h=500&fit=crop',
    ],
    availableUnits: 40,
    viewerCount: 312,
    averageRating: 4.7,
    reviews: [],
    status: 'approved',
  },
  {
    id: 'prod-013',
    vendorId: 'vendor-003',
    vendorName: 'MobileWorld',
    title: 'Western Digital My Passport - 4TB',
    description: 'Reliable portable hard drive with 4TB capacity and USB 3.0 connectivity.',
    price: 4500,
    category: 'Storage Devices',
    images: [
      'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500&h=500&fit=crop',
    ],
    availableUnits: 60,
    viewerCount: 189,
    averageRating: 4.5,
    reviews: [],
    status: 'approved',
  },
  {
    id: 'prod-014',
    vendorId: 'vendor-001',
    vendorName: 'TechHub Electronics',
    title: 'Crucial MX500 SSD - 1TB',
    description: 'Reliable 2.5-inch SATA SSD with excellent performance and durability.',
    price: 3200,
    category: 'Storage Devices',
    images: [
      'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500&h=500&fit=crop',
    ],
    availableUnits: 75,
    viewerCount: 156,
    averageRating: 4.6,
    reviews: [],
    status: 'approved',
  },

  // Smartwatches
  {
    id: 'prod-015',
    vendorId: 'vendor-001',
    vendorName: 'TechHub Electronics',
    title: 'Apple Watch Series 9 - 45mm',
    description: 'Latest Apple smartwatch with always-on display, fitness tracking, and health monitoring.',
    price: 15000,
    category: 'Smartwatches',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    ],
    availableUnits: 28,
    viewerCount: 654,
    averageRating: 4.8,
    reviews: [
      {
        id: 'rev-007',
        userId: 'user-007',
        username: 'Mona E.',
        rating: 5,
        comment: 'Perfect smartwatch! Great integration with iPhone.',
        date: '2026-04-06',
      },
    ],
    status: 'approved',
  },
  {
    id: 'prod-016',
    vendorId: 'vendor-002',
    vendorName: 'ElectroMart',
    title: 'Samsung Galaxy Watch 6 Classic',
    description: 'Premium Android smartwatch with rotating bezel, AMOLED display, and comprehensive health tracking.',
    price: 12000,
    category: 'Smartwatches',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    ],
    availableUnits: 32,
    viewerCount: 523,
    averageRating: 4.7,
    reviews: [],
    status: 'approved',
  },
  {
    id: 'prod-017',
    vendorId: 'vendor-003',
    vendorName: 'MobileWorld',
    title: 'Garmin Epix Gen 2 - Sports Watch',
    description: 'Advanced sports smartwatch with AMOLED display, multi-GNSS, and comprehensive sports modes.',
    price: 11000,
    category: 'Smartwatches',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    ],
    availableUnits: 20,
    viewerCount: 378,
    averageRating: 4.6,
    reviews: [],
    status: 'approved',
  },

  // Tablets
  {
    id: 'prod-018',
    vendorId: 'vendor-001',
    vendorName: 'TechHub Electronics',
    title: 'iPad Pro 12.9-inch (M2)',
    description: 'Powerful tablet with M2 chip, ProMotion display, and support for Apple Pencil Pro.',
    price: 35000,
    category: 'Tablets',
    images: [
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=500&fit=crop',
    ],
    availableUnits: 16,
    viewerCount: 789,
    averageRating: 4.9,
    reviews: [
      {
        id: 'rev-008',
        userId: 'user-008',
        username: 'Zainab R.',
        rating: 5,
        comment: 'Excellent tablet for creative work. Display is stunning.',
        date: '2026-04-07',
      },
    ],
    status: 'approved',
  },
  {
    id: 'prod-019',
    vendorId: 'vendor-002',
    vendorName: 'ElectroMart',
    title: 'Samsung Galaxy Tab S9 Ultra',
    description: 'Premium Android tablet with 14.6-inch AMOLED display and S Pen included.',
    price: 28000,
    category: 'Tablets',
    images: [
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=500&fit=crop',
    ],
    availableUnits: 12,
    viewerCount: 612,
    averageRating: 4.7,
    reviews: [],
    status: 'approved',
  },
  {
    id: 'prod-020',
    vendorId: 'vendor-003',
    vendorName: 'MobileWorld',
    title: 'iPad Air 11-inch (M1)',
    description: 'Versatile tablet with M1 chip, stunning display, and great value for money.',
    price: 22000,
    category: 'Tablets',
    images: [
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=500&fit=crop',
    ],
    availableUnits: 24,
    viewerCount: 445,
    averageRating: 4.6,
    reviews: [],
    status: 'approved',
  },
];

export const getProductsResponse = {
  success: true,
  data: mockProducts,
  message: '',
};
