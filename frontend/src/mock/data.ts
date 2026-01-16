import {
  Branch,
  StoreLink,
  Order,
  OrderStatus,
  OrderType,
  FoodPlatform,
  MenuItem,
  MenuMapping,
  DashboardStats,
} from '../types';

// Mock Branches
export const mockBranches: Branch[] = [
  {
    id: 'branch-1',
    name: 'Chi nhánh Quận 1 - Nguyễn Huệ',
    address: '123 Nguyễn Huệ, Quận 1, TP.HCM',
    phone: '028-1234-5678',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'branch-2',
    name: 'Chi nhánh Quận 3 - Võ Văn Tần',
    address: '456 Võ Văn Tần, Quận 3, TP.HCM',
    phone: '028-2345-6789',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'branch-3',
    name: 'Chi nhánh Quận 7 - Phú Mỹ Hưng',
    address: '789 Nguyễn Đức Cảnh, Quận 7, TP.HCM',
    phone: '028-3456-7890',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
];

// Mock Store Links
export const mockStoreLinks: StoreLink[] = [
  {
    id: 'link-1',
    branchId: 'branch-1',
    branch: mockBranches[0],
    platform: FoodPlatform.GRABFOOD,
    storeId: 'grab-store-001',
    storeName: 'Nhà hàng ABC - Nguyễn Huệ (GrabFood)',
    username: 'abc_nguyen_hue',
    isActive: true,
    lastSyncAt: '2024-01-15T10:30:00Z',
    autoConfirm: true,
    autoPrintBill: true,
    autoPrintItem: true,
    autoPrintLabel: false,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
  },
  {
    id: 'link-2',
    branchId: 'branch-1',
    branch: mockBranches[0],
    platform: FoodPlatform.SHOPEEFOOD,
    storeId: 'shopee-store-001',
    storeName: 'Nhà hàng ABC - Nguyễn Huệ (ShopeeFood)',
    username: 'abc_nguyen_hue_shopee',
    isActive: true,
    lastSyncAt: '2024-01-15T10:25:00Z',
    autoConfirm: false,
    autoPrintBill: true,
    autoPrintItem: false,
    autoPrintLabel: false,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:25:00Z',
  },
  {
    id: 'link-3',
    branchId: 'branch-2',
    branch: mockBranches[1],
    platform: FoodPlatform.GRABFOOD,
    storeId: 'grab-store-002',
    storeName: 'Nhà hàng ABC - Võ Văn Tần (GrabFood)',
    username: 'abc_vo_van_tan',
    isActive: true,
    lastSyncAt: '2024-01-15T10:28:00Z',
    autoConfirm: true,
    autoPrintBill: true,
    autoPrintItem: true,
    autoPrintLabel: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:28:00Z',
  },
  {
    id: 'link-4',
    branchId: 'branch-2',
    branch: mockBranches[1],
    platform: FoodPlatform.BEFOOD,
    storeId: 'be-store-001',
    storeName: 'Nhà hàng ABC - Võ Văn Tần (BeFood)',
    username: 'abc_vvt_befood',
    isActive: false,
    lastSyncAt: '2024-01-14T18:00:00Z',
    autoConfirm: false,
    autoPrintBill: false,
    autoPrintItem: false,
    autoPrintLabel: false,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-14T18:00:00Z',
  },
];

// Mock Menu Items
export const mockMenuItems: MenuItem[] = [
  { id: 'item-1', branchId: 'branch-1', name: 'Phở bò tái', price: 55000, category: 'Phở', isActive: true, stock: 100, unit: 'tô' },
  { id: 'item-2', branchId: 'branch-1', name: 'Phở bò chín', price: 55000, category: 'Phở', isActive: true, stock: 100, unit: 'tô' },
  { id: 'item-3', branchId: 'branch-1', name: 'Phở gà', price: 50000, category: 'Phở', isActive: true, stock: 80, unit: 'tô' },
  { id: 'item-4', branchId: 'branch-1', name: 'Bún bò Huế', price: 60000, category: 'Bún', isActive: true, stock: 60, unit: 'tô' },
  { id: 'item-5', branchId: 'branch-1', name: 'Cơm sườn bì chả', price: 45000, category: 'Cơm', isActive: true, stock: 50, unit: 'phần' },
  { id: 'item-6', branchId: 'branch-1', name: 'Cơm tấm sườn', price: 40000, category: 'Cơm', isActive: true, stock: 50, unit: 'phần' },
  { id: 'item-7', branchId: 'branch-1', name: 'Trà đá', price: 5000, category: 'Đồ uống', isActive: true, stock: 200, unit: 'ly' },
  { id: 'item-8', branchId: 'branch-1', name: 'Nước ngọt', price: 15000, category: 'Đồ uống', isActive: true, stock: 100, unit: 'lon' },
];

// Mock Menu Mappings
export const mockMenuMappings: MenuMapping[] = [
  { id: 'map-1', menuItemId: 'item-1', menuItem: mockMenuItems[0], platform: FoodPlatform.GRABFOOD, platformItemId: 'grab-pho-1', platformItemName: 'Phở bò tái nạm', conversionRate: 1, isActive: true },
  { id: 'map-2', menuItemId: 'item-1', menuItem: mockMenuItems[0], platform: FoodPlatform.SHOPEEFOOD, platformItemId: 'shopee-pho-1', platformItemName: 'Phở bò tái', conversionRate: 1, isActive: true },
  { id: 'map-3', menuItemId: 'item-4', menuItem: mockMenuItems[3], platform: FoodPlatform.GRABFOOD, platformItemId: 'grab-bun-1', platformItemName: 'Bún bò Huế đặc biệt', conversionRate: 1, isActive: true },
  { id: 'map-4', menuItemId: 'item-5', menuItem: mockMenuItems[4], platform: FoodPlatform.GRABFOOD, platformItemId: 'grab-com-1', platformItemName: 'Cơm sườn bì chả trứng', conversionRate: 1, isActive: true },
];

// Mock Orders
export const mockOrders: Order[] = [
  {
    id: 'order-1',
    platformOrderId: 'GRAB-20240115-001',
    platform: FoodPlatform.GRABFOOD,
    storeLinkId: 'link-1',
    storeLink: mockStoreLinks[0],
    branchId: 'branch-1',
    branch: mockBranches[0],
    customerName: 'Nguyễn Văn A',
    customerPhone: '0901234567',
    customerAddress: '123 Lê Lợi, Quận 1, TP.HCM',
    status: OrderStatus.NEW,
    orderType: OrderType.NORMAL,
    items: [
      { id: 'oi-1', orderId: 'order-1', platformItemId: 'grab-pho-1', platformItemName: 'Phở bò tái nạm', quantity: 2, price: 55000 },
      { id: 'oi-2', orderId: 'order-1', platformItemId: 'grab-drink-1', platformItemName: 'Trà đá', quantity: 2, price: 5000 },
    ],
    subtotal: 120000,
    deliveryFee: 15000,
    discount: 10000,
    total: 125000,
    note: 'Ít hành, nhiều giá',
    isPrintedBill: false,
    isPrintedItem: false,
    isPrintedLabel: false,
    platformCreatedAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
  },
  {
    id: 'order-2',
    platformOrderId: 'SHOPEE-20240115-002',
    platform: FoodPlatform.SHOPEEFOOD,
    storeLinkId: 'link-2',
    storeLink: mockStoreLinks[1],
    branchId: 'branch-1',
    branch: mockBranches[0],
    customerName: 'Trần Thị B',
    customerPhone: '0912345678',
    customerAddress: '456 Nguyễn Trãi, Quận 5, TP.HCM',
    status: OrderStatus.NEW,
    orderType: OrderType.NORMAL,
    items: [
      { id: 'oi-3', orderId: 'order-2', platformItemId: 'shopee-bun-1', platformItemName: 'Bún bò Huế', quantity: 1, price: 60000 },
      { id: 'oi-4', orderId: 'order-2', platformItemId: 'shopee-com-1', platformItemName: 'Cơm sườn bì', quantity: 1, price: 45000 },
    ],
    subtotal: 105000,
    deliveryFee: 20000,
    discount: 0,
    total: 125000,
    isPrintedBill: false,
    isPrintedItem: false,
    isPrintedLabel: false,
    platformCreatedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
  },
  {
    id: 'order-3',
    platformOrderId: 'GRAB-20240115-003',
    platform: FoodPlatform.GRABFOOD,
    storeLinkId: 'link-3',
    storeLink: mockStoreLinks[2],
    branchId: 'branch-2',
    branch: mockBranches[1],
    customerName: 'Lê Văn C',
    customerPhone: '0923456789',
    customerAddress: '789 CMT8, Quận 3, TP.HCM',
    status: OrderStatus.CONFIRMED,
    orderType: OrderType.NORMAL,
    items: [
      { id: 'oi-5', orderId: 'order-3', platformItemId: 'grab-pho-2', platformItemName: 'Phở gà', quantity: 3, price: 50000 },
    ],
    subtotal: 150000,
    deliveryFee: 12000,
    discount: 15000,
    total: 147000,
    isPrintedBill: true,
    isPrintedItem: true,
    isPrintedLabel: false,
    platformCreatedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    confirmedAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
  },
  {
    id: 'order-4',
    platformOrderId: 'GRAB-20240115-004',
    platform: FoodPlatform.GRABFOOD,
    storeLinkId: 'link-1',
    storeLink: mockStoreLinks[0],
    branchId: 'branch-1',
    branch: mockBranches[0],
    customerName: 'Phạm Thị D',
    customerPhone: '0934567890',
    customerAddress: '111 Hai Bà Trưng, Quận 1, TP.HCM',
    status: OrderStatus.PREPARING,
    orderType: OrderType.SCHEDULED,
    scheduledTime: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
    items: [
      { id: 'oi-6', orderId: 'order-4', platformItemId: 'grab-com-1', platformItemName: 'Cơm sườn bì chả', quantity: 5, price: 45000 },
      { id: 'oi-7', orderId: 'order-4', platformItemId: 'grab-drink-2', platformItemName: 'Nước ngọt', quantity: 5, price: 15000 },
    ],
    subtotal: 300000,
    deliveryFee: 0,
    discount: 30000,
    total: 270000,
    note: 'Đơn hàng đặt trước cho tiệc công ty',
    isPrintedBill: true,
    isPrintedItem: true,
    isPrintedLabel: true,
    platformCreatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    confirmedAt: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: 'order-5',
    platformOrderId: 'SHOPEE-20240115-005',
    platform: FoodPlatform.SHOPEEFOOD,
    storeLinkId: 'link-2',
    storeLink: mockStoreLinks[1],
    branchId: 'branch-1',
    branch: mockBranches[0],
    customerName: 'Hoàng Văn E',
    customerPhone: '0945678901',
    customerAddress: '222 Pasteur, Quận 3, TP.HCM',
    status: OrderStatus.COMPLETED,
    orderType: OrderType.NORMAL,
    items: [
      { id: 'oi-8', orderId: 'order-5', platformItemId: 'shopee-pho-1', platformItemName: 'Phở bò tái', quantity: 2, price: 55000 },
    ],
    subtotal: 110000,
    deliveryFee: 18000,
    discount: 8000,
    total: 120000,
    isPrintedBill: true,
    isPrintedItem: true,
    isPrintedLabel: true,
    platformCreatedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    confirmedAt: new Date(Date.now() - 2.8 * 60 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'order-6',
    platformOrderId: 'BE-20240115-001',
    platform: FoodPlatform.BEFOOD,
    storeLinkId: 'link-4',
    storeLink: mockStoreLinks[3],
    branchId: 'branch-2',
    branch: mockBranches[1],
    customerName: 'Đỗ Thị F',
    customerPhone: '0956789012',
    customerAddress: '333 Lý Tự Trọng, Quận 1, TP.HCM',
    status: OrderStatus.CANCELLED,
    orderType: OrderType.NORMAL,
    items: [
      { id: 'oi-9', orderId: 'order-6', platformItemId: 'be-pho-1', platformItemName: 'Phở bò viên', quantity: 1, price: 55000 },
    ],
    subtotal: 55000,
    deliveryFee: 10000,
    discount: 0,
    total: 65000,
    isPrintedBill: false,
    isPrintedItem: false,
    isPrintedLabel: false,
    platformCreatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    cancelledAt: new Date(Date.now() - 3.5 * 60 * 60 * 1000).toISOString(),
    cancelReason: 'Khách hàng huỷ đơn',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3.5 * 60 * 60 * 1000).toISOString(),
  },
];

// Mock Dashboard Stats
export const mockDashboardStats: DashboardStats = {
  todayOrders: 156,
  todayRevenue: 18750000,
  pendingOrders: 12,
  completedOrders: 138,
  cancelledOrders: 6,
  avgOrderValue: 120192,
  ordersByPlatform: [
    { platform: FoodPlatform.GRABFOOD, count: 89, revenue: 10680000 },
    { platform: FoodPlatform.SHOPEEFOOD, count: 52, revenue: 6240000 },
    { platform: FoodPlatform.BEFOOD, count: 15, revenue: 1830000 },
  ],
  ordersByHour: [
    { hour: 6, count: 5 },
    { hour: 7, count: 12 },
    { hour: 8, count: 8 },
    { hour: 9, count: 6 },
    { hour: 10, count: 15 },
    { hour: 11, count: 28 },
    { hour: 12, count: 35 },
    { hour: 13, count: 22 },
    { hour: 14, count: 10 },
    { hour: 15, count: 8 },
    { hour: 16, count: 12 },
    { hour: 17, count: 18 },
    { hour: 18, count: 32 },
    { hour: 19, count: 28 },
    { hour: 20, count: 15 },
    { hour: 21, count: 8 },
  ],
  recentOrders: mockOrders.slice(0, 5),
};

// Helper functions
export const getPlatformColor = (platform: FoodPlatform): string => {
  switch (platform) {
    case FoodPlatform.GRABFOOD:
      return '#00B14F';
    case FoodPlatform.SHOPEEFOOD:
      return '#EE4D2D';
    case FoodPlatform.BEFOOD:
      return '#00A8E8';
    default:
      return '#666666';
  }
};

export const getPlatformName = (platform: FoodPlatform): string => {
  switch (platform) {
    case FoodPlatform.GRABFOOD:
      return 'GrabFood';
    case FoodPlatform.SHOPEEFOOD:
      return 'ShopeeFood';
    case FoodPlatform.BEFOOD:
      return 'BeFood';
    default:
      return 'Unknown';
  }
};

export const getStatusColor = (status: OrderStatus): string => {
  switch (status) {
    case OrderStatus.NEW:
      return '#1890ff';
    case OrderStatus.CONFIRMED:
      return '#52c41a';
    case OrderStatus.PREPARING:
      return '#faad14';
    case OrderStatus.READY:
      return '#13c2c2';
    case OrderStatus.COMPLETED:
      return '#52c41a';
    case OrderStatus.CANCELLED:
      return '#ff4d4f';
    default:
      return '#666666';
  }
};

export const getStatusText = (status: OrderStatus): string => {
  switch (status) {
    case OrderStatus.NEW:
      return 'Đơn mới';
    case OrderStatus.CONFIRMED:
      return 'Đã xác nhận';
    case OrderStatus.PREPARING:
      return 'Đang chuẩn bị';
    case OrderStatus.READY:
      return 'Sẵn sàng';
    case OrderStatus.COMPLETED:
      return 'Hoàn tất';
    case OrderStatus.CANCELLED:
      return 'Đã huỷ';
    default:
      return 'Không xác định';
  }
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
};

export const formatDateTime = (dateString: string): string => {
  return new Date(dateString).toLocaleString('vi-VN');
};

export const formatTime = (dateString: string): string => {
  return new Date(dateString).toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getTimeAgo = (dateString: string): string => {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 1) return 'Vừa xong';
  if (diffMins < 60) return `${diffMins} phút trước`;

  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} giờ trước`;

  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays} ngày trước`;
};
