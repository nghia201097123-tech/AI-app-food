import {
  Platform,
  OrderStatus,
  OrderType,
  Branch,
  FoodAppAccount,
  MenuItem,
  MenuMapping,
  Order,
  OrderConfig,
  DashboardStats,
} from '../types';

// ============ MOCK BRANCHES ============
export const mockBranches: Branch[] = [
  {
    id: '1',
    tenantId: '1',
    name: 'Chi nhánh Quận 1',
    address: '123 Nguyễn Huệ, Quận 1, TP.HCM',
    phone: '028 1234 5678',
    isActive: true,
    printConfig: {
      printBill: true,
      printItems: true,
      printLabels: false,
      printerName: 'EPSON TM-T82',
    },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    tenantId: '1',
    name: 'Chi nhánh Quận 3',
    address: '456 Lê Văn Sỹ, Quận 3, TP.HCM',
    phone: '028 2345 6789',
    isActive: true,
    printConfig: {
      printBill: true,
      printItems: true,
      printLabels: true,
      printerName: 'EPSON TM-T82',
    },
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '3',
    tenantId: '1',
    name: 'Chi nhánh Quận 7',
    address: '789 Nguyễn Thị Thập, Quận 7, TP.HCM',
    phone: '028 3456 7890',
    isActive: false,
    printConfig: {
      printBill: true,
      printItems: false,
      printLabels: false,
    },
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z',
  },
];

// ============ MOCK FOOD APP ACCOUNTS ============
export const mockFoodAppAccounts: FoodAppAccount[] = [
  {
    id: '1',
    branchId: '1',
    platform: Platform.GRABFOOD,
    username: 'restaurant_q1_grab',
    storeId: 'GRAB001',
    storeName: 'Nhà hàng ABC - Quận 1',
    isActive: true,
    lastSyncAt: '2024-03-15T10:30:00Z',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-03-15T10:30:00Z',
  },
  {
    id: '2',
    branchId: '1',
    platform: Platform.SHOPEEFOOD,
    username: 'restaurant_q1_shopee',
    storeId: 'SHOPEE001',
    storeName: 'Nhà hàng ABC - Q1',
    isActive: true,
    lastSyncAt: '2024-03-15T10:28:00Z',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-03-15T10:28:00Z',
  },
  {
    id: '3',
    branchId: '1',
    platform: Platform.BEFOOD,
    username: 'restaurant_q1_befood',
    storeId: 'BEFOOD001',
    storeName: 'Nhà hàng ABC Quận 1',
    isActive: true,
    lastSyncAt: '2024-03-15T10:25:00Z',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-03-15T10:25:00Z',
  },
  {
    id: '4',
    branchId: '2',
    platform: Platform.GRABFOOD,
    username: 'restaurant_q3_grab',
    storeId: 'GRAB002',
    storeName: 'Nhà hàng ABC - Quận 3',
    isActive: true,
    lastSyncAt: '2024-03-15T10:29:00Z',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-03-15T10:29:00Z',
  },
  {
    id: '5',
    branchId: '2',
    platform: Platform.SHOPEEFOOD,
    username: 'restaurant_q3_shopee',
    storeId: 'SHOPEE002',
    storeName: 'Nhà hàng ABC - Q3',
    isActive: false,
    lastSyncAt: '2024-03-10T10:00:00Z',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-03-10T10:00:00Z',
  },
];

// ============ MOCK MENU ITEMS ============
export const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    branchId: '1',
    name: 'Phở Bò Tái',
    price: 55000,
    category: 'Phở',
    sku: 'PHO001',
    ingredients: [
      { ingredientId: '1', ingredientName: 'Bánh phở', quantity: 200, unit: 'g' },
      { ingredientId: '2', ingredientName: 'Thịt bò', quantity: 100, unit: 'g' },
    ],
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    branchId: '1',
    name: 'Phở Bò Chín',
    price: 50000,
    category: 'Phở',
    sku: 'PHO002',
    ingredients: [
      { ingredientId: '1', ingredientName: 'Bánh phở', quantity: 200, unit: 'g' },
      { ingredientId: '3', ingredientName: 'Thịt bò chín', quantity: 100, unit: 'g' },
    ],
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '3',
    branchId: '1',
    name: 'Bún Bò Huế',
    price: 60000,
    category: 'Bún',
    sku: 'BUN001',
    ingredients: [
      { ingredientId: '4', ingredientName: 'Bún', quantity: 200, unit: 'g' },
      { ingredientId: '5', ingredientName: 'Thịt bò huế', quantity: 120, unit: 'g' },
    ],
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '4',
    branchId: '1',
    name: 'Cơm Sườn Bì Chả',
    price: 45000,
    category: 'Cơm',
    sku: 'COM001',
    ingredients: [
      { ingredientId: '6', ingredientName: 'Cơm', quantity: 250, unit: 'g' },
      { ingredientId: '7', ingredientName: 'Sườn', quantity: 100, unit: 'g' },
    ],
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '5',
    branchId: '1',
    name: 'Trà Đá',
    price: 5000,
    category: 'Nước uống',
    sku: 'NUOC001',
    ingredients: [],
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
];

// ============ MOCK MENU MAPPINGS ============
export const mockMenuMappings: MenuMapping[] = [
  {
    id: '1',
    menuItemId: '1',
    menuItem: mockMenuItems[0],
    foodAppAccountId: '1',
    foodAppAccount: mockFoodAppAccounts[0],
    externalItemId: 'GRAB_PHO_001',
    externalItemName: 'Phở Bò Tái Đặc Biệt',
    ratio: 1,
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    menuItemId: '1',
    menuItem: mockMenuItems[0],
    foodAppAccountId: '2',
    foodAppAccount: mockFoodAppAccounts[1],
    externalItemId: 'SHOPEE_PHO_001',
    externalItemName: 'Phở Bò Tái',
    ratio: 1,
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '3',
    menuItemId: '2',
    menuItem: mockMenuItems[1],
    foodAppAccountId: '1',
    foodAppAccount: mockFoodAppAccounts[0],
    externalItemId: 'GRAB_PHO_002',
    externalItemName: 'Phở Bò Chín',
    ratio: 1,
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '4',
    menuItemId: '3',
    menuItem: mockMenuItems[2],
    foodAppAccountId: '1',
    foodAppAccount: mockFoodAppAccounts[0],
    externalItemId: 'GRAB_BUN_001',
    externalItemName: 'Bún Bò Huế Đặc Biệt',
    ratio: 1,
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
];

// ============ MOCK ORDERS ============
export const mockOrders: Order[] = [
  {
    id: '1',
    branchId: '1',
    branch: mockBranches[0],
    foodAppAccountId: '1',
    foodAppAccount: mockFoodAppAccounts[0],
    externalOrderId: 'GRAB-2024031500001',
    platform: Platform.GRABFOOD,
    orderType: OrderType.NORMAL,
    status: OrderStatus.NEW,
    customerName: 'Nguyễn Văn A',
    customerPhone: '0901234567',
    customerAddress: '123 Lê Lợi, Quận 1, TP.HCM',
    subtotal: 110000,
    discount: 10000,
    deliveryFee: 15000,
    total: 115000,
    note: 'Ít hành',
    scheduledTime: null,
    confirmedAt: null,
    completedAt: null,
    cancelledAt: null,
    printStatus: {
      billPrinted: false,
      itemsPrinted: false,
      labelsPrinted: false,
    },
    items: [
      {
        id: '1',
        orderId: '1',
        menuMappingId: '1',
        externalItemId: 'GRAB_PHO_001',
        itemName: 'Phở Bò Tái Đặc Biệt',
        quantity: 2,
        unitPrice: 55000,
        totalPrice: 110000,
        options: [
          { name: 'Size', value: 'Lớn', price: 0 },
        ],
        note: 'Ít hành',
      },
    ],
    createdAt: '2024-03-15T10:30:00Z',
    updatedAt: '2024-03-15T10:30:00Z',
  },
  {
    id: '2',
    branchId: '1',
    branch: mockBranches[0],
    foodAppAccountId: '2',
    foodAppAccount: mockFoodAppAccounts[1],
    externalOrderId: 'SHOPEE-2024031500002',
    platform: Platform.SHOPEEFOOD,
    orderType: OrderType.NORMAL,
    status: OrderStatus.CONFIRMED,
    customerName: 'Trần Thị B',
    customerPhone: '0912345678',
    customerAddress: '456 Nguyễn Trãi, Quận 5, TP.HCM',
    subtotal: 165000,
    discount: 15000,
    deliveryFee: 20000,
    total: 170000,
    note: '',
    scheduledTime: null,
    confirmedAt: '2024-03-15T10:25:00Z',
    completedAt: null,
    cancelledAt: null,
    printStatus: {
      billPrinted: true,
      itemsPrinted: true,
      labelsPrinted: false,
    },
    items: [
      {
        id: '2',
        orderId: '2',
        menuMappingId: '2',
        externalItemId: 'SHOPEE_PHO_001',
        itemName: 'Phở Bò Tái',
        quantity: 1,
        unitPrice: 55000,
        totalPrice: 55000,
        options: [],
        note: '',
      },
      {
        id: '3',
        orderId: '2',
        menuMappingId: null,
        externalItemId: 'SHOPEE_BUN_001',
        itemName: 'Bún Bò Huế',
        quantity: 1,
        unitPrice: 60000,
        totalPrice: 60000,
        options: [],
        note: '',
      },
      {
        id: '4',
        orderId: '2',
        menuMappingId: null,
        externalItemId: 'SHOPEE_COM_001',
        itemName: 'Cơm Sườn Bì Chả',
        quantity: 1,
        unitPrice: 50000,
        totalPrice: 50000,
        options: [
          { name: 'Thêm trứng', value: 'Có', price: 5000 },
        ],
        note: '',
      },
    ],
    createdAt: '2024-03-15T10:20:00Z',
    updatedAt: '2024-03-15T10:25:00Z',
  },
  {
    id: '3',
    branchId: '1',
    branch: mockBranches[0],
    foodAppAccountId: '3',
    foodAppAccount: mockFoodAppAccounts[2],
    externalOrderId: 'BEFOOD-2024031500003',
    platform: Platform.BEFOOD,
    orderType: OrderType.PRE_ORDER,
    status: OrderStatus.CONFIRMED,
    customerName: 'Lê Văn C',
    customerPhone: '0923456789',
    customerAddress: '789 Võ Văn Tần, Quận 3, TP.HCM',
    subtotal: 240000,
    discount: 0,
    deliveryFee: 25000,
    total: 265000,
    note: 'Giao lúc 12h trưa',
    scheduledTime: '2024-03-15T12:00:00Z',
    confirmedAt: '2024-03-15T09:35:00Z',
    completedAt: null,
    cancelledAt: null,
    printStatus: {
      billPrinted: true,
      itemsPrinted: true,
      labelsPrinted: true,
    },
    items: [
      {
        id: '5',
        orderId: '3',
        menuMappingId: null,
        externalItemId: 'BEFOOD_PHO_001',
        itemName: 'Phở Bò Đặc Biệt',
        quantity: 4,
        unitPrice: 60000,
        totalPrice: 240000,
        options: [
          { name: 'Size', value: 'Đặc biệt', price: 5000 },
        ],
        note: '',
      },
    ],
    createdAt: '2024-03-15T09:30:00Z',
    updatedAt: '2024-03-15T09:35:00Z',
  },
  {
    id: '4',
    branchId: '2',
    branch: mockBranches[1],
    foodAppAccountId: '4',
    foodAppAccount: mockFoodAppAccounts[3],
    externalOrderId: 'GRAB-2024031500004',
    platform: Platform.GRABFOOD,
    orderType: OrderType.NORMAL,
    status: OrderStatus.COMPLETED,
    customerName: 'Phạm Thị D',
    customerPhone: '0934567890',
    customerAddress: '321 Cách Mạng Tháng 8, Quận 10, TP.HCM',
    subtotal: 95000,
    discount: 5000,
    deliveryFee: 18000,
    total: 108000,
    note: '',
    scheduledTime: null,
    confirmedAt: '2024-03-15T09:05:00Z',
    completedAt: '2024-03-15T09:45:00Z',
    cancelledAt: null,
    printStatus: {
      billPrinted: true,
      itemsPrinted: true,
      labelsPrinted: true,
    },
    items: [
      {
        id: '6',
        orderId: '4',
        menuMappingId: null,
        externalItemId: 'GRAB_COM_001',
        itemName: 'Cơm Sườn Bì',
        quantity: 2,
        unitPrice: 45000,
        totalPrice: 90000,
        options: [],
        note: '',
      },
      {
        id: '7',
        orderId: '4',
        menuMappingId: null,
        externalItemId: 'GRAB_NUOC_001',
        itemName: 'Trà Đá',
        quantity: 1,
        unitPrice: 5000,
        totalPrice: 5000,
        options: [],
        note: '',
      },
    ],
    createdAt: '2024-03-15T09:00:00Z',
    updatedAt: '2024-03-15T09:45:00Z',
  },
  {
    id: '5',
    branchId: '1',
    branch: mockBranches[0],
    foodAppAccountId: '1',
    foodAppAccount: mockFoodAppAccounts[0],
    externalOrderId: 'GRAB-2024031500005',
    platform: Platform.GRABFOOD,
    orderType: OrderType.NORMAL,
    status: OrderStatus.CANCELLED,
    customerName: 'Hoàng Văn E',
    customerPhone: '0945678901',
    customerAddress: '654 Điện Biên Phủ, Quận Bình Thạnh, TP.HCM',
    subtotal: 120000,
    discount: 0,
    deliveryFee: 22000,
    total: 142000,
    note: 'Khách huỷ - Đợi lâu',
    scheduledTime: null,
    confirmedAt: '2024-03-15T08:35:00Z',
    completedAt: null,
    cancelledAt: '2024-03-15T09:00:00Z',
    printStatus: {
      billPrinted: true,
      itemsPrinted: true,
      labelsPrinted: false,
    },
    items: [
      {
        id: '8',
        orderId: '5',
        menuMappingId: null,
        externalItemId: 'GRAB_BUN_002',
        itemName: 'Bún Bò Huế Đặc Biệt',
        quantity: 2,
        unitPrice: 60000,
        totalPrice: 120000,
        options: [],
        note: '',
      },
    ],
    createdAt: '2024-03-15T08:30:00Z',
    updatedAt: '2024-03-15T09:00:00Z',
  },
];

// ============ MOCK ORDER CONFIG ============
export const mockOrderConfigs: OrderConfig[] = [
  {
    id: '1',
    branchId: '1',
    autoConfirm: true,
    autoConfirmDelay: 30,
    printBill: true,
    printItems: true,
    printLabels: false,
    notificationSettings: {
      soundEnabled: true,
      soundFile: 'new_order.mp3',
      pushEnabled: true,
    },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    branchId: '2',
    autoConfirm: false,
    autoConfirmDelay: 0,
    printBill: true,
    printItems: true,
    printLabels: true,
    notificationSettings: {
      soundEnabled: true,
      soundFile: 'bell.mp3',
      pushEnabled: false,
    },
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
];

// ============ MOCK DASHBOARD STATS ============
export const mockDashboardStats: DashboardStats = {
  todayOrders: 45,
  todayRevenue: 4850000,
  pendingOrders: 3,
  completedOrders: 38,
  cancelledOrders: 4,
  ordersByPlatform: [
    { platform: Platform.GRABFOOD, orders: 20, revenue: 2200000 },
    { platform: Platform.SHOPEEFOOD, orders: 15, revenue: 1650000 },
    { platform: Platform.BEFOOD, orders: 10, revenue: 1000000 },
  ],
  recentOrders: mockOrders.slice(0, 5),
  hourlyOrders: [
    { hour: 7, orders: 2, revenue: 150000 },
    { hour: 8, orders: 3, revenue: 280000 },
    { hour: 9, orders: 5, revenue: 450000 },
    { hour: 10, orders: 8, revenue: 720000 },
    { hour: 11, orders: 12, revenue: 1200000 },
    { hour: 12, orders: 10, revenue: 980000 },
    { hour: 13, orders: 5, revenue: 520000 },
    { hour: 14, orders: 0, revenue: 0 },
    { hour: 15, orders: 0, revenue: 0 },
  ],
};

// ============ HELPER FUNCTIONS ============
export const getPlatformColor = (platform: Platform): string => {
  const colors = {
    [Platform.GRABFOOD]: '#00B14F',
    [Platform.SHOPEEFOOD]: '#EE4D2D',
    [Platform.BEFOOD]: '#FF6B00',
  };
  return colors[platform] || '#666';
};

export const getPlatformName = (platform: Platform): string => {
  const names = {
    [Platform.GRABFOOD]: 'GrabFood',
    [Platform.SHOPEEFOOD]: 'ShopeeFood',
    [Platform.BEFOOD]: 'BeFood',
  };
  return names[platform] || platform;
};

export const getStatusColor = (status: OrderStatus): string => {
  const colors = {
    [OrderStatus.NEW]: '#1890ff',
    [OrderStatus.CONFIRMED]: '#faad14',
    [OrderStatus.COMPLETED]: '#52c41a',
    [OrderStatus.CANCELLED]: '#ff4d4f',
  };
  return colors[status] || '#666';
};

export const getStatusName = (status: OrderStatus): string => {
  const names = {
    [OrderStatus.NEW]: 'Đơn mới',
    [OrderStatus.CONFIRMED]: 'Đã xác nhận',
    [OrderStatus.COMPLETED]: 'Hoàn tất',
    [OrderStatus.CANCELLED]: 'Đã huỷ',
  };
  return names[status] || status;
};

export const getOrderTypeName = (type: OrderType): string => {
  const names = {
    [OrderType.NORMAL]: 'Đơn thường',
    [OrderType.PRE_ORDER]: 'Đặt trước',
  };
  return names[type] || type;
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
