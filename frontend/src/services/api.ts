import {
  Branch,
  FoodAppAccount,
  MenuItem,
  MenuMapping,
  Order,
  OrderConfig,
  OrderFilter,
  DashboardStats,
  PaginatedResponse,
  OrderStatus,
  FoodAppAccountFormData,
  MenuMappingFormData,
  BranchFormData,
} from '../types';
import {
  mockBranches,
  mockFoodAppAccounts,
  mockMenuItems,
  mockMenuMappings,
  mockOrders,
  mockOrderConfigs,
  mockDashboardStats,
} from './mockData';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// ============ BRANCH API ============
export const branchApi = {
  getAll: async (): Promise<Branch[]> => {
    await delay(300);
    return mockBranches;
  },

  getById: async (id: string): Promise<Branch | undefined> => {
    await delay(200);
    return mockBranches.find(b => b.id === id);
  },

  create: async (data: BranchFormData): Promise<Branch> => {
    await delay(500);
    const newBranch: Branch = {
      id: String(mockBranches.length + 1),
      tenantId: '1',
      ...data,
      printConfig: {
        printBill: true,
        printItems: true,
        printLabels: false,
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockBranches.push(newBranch);
    return newBranch;
  },

  update: async (id: string, data: Partial<BranchFormData>): Promise<Branch> => {
    await delay(500);
    const index = mockBranches.findIndex(b => b.id === id);
    if (index === -1) throw new Error('Branch not found');
    mockBranches[index] = {
      ...mockBranches[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    return mockBranches[index];
  },

  delete: async (id: string): Promise<void> => {
    await delay(500);
    const index = mockBranches.findIndex(b => b.id === id);
    if (index !== -1) {
      mockBranches.splice(index, 1);
    }
  },
};

// ============ FOOD APP ACCOUNT API ============
export const foodAppAccountApi = {
  getAll: async (branchId?: string): Promise<FoodAppAccount[]> => {
    await delay(300);
    if (branchId) {
      return mockFoodAppAccounts.filter(a => a.branchId === branchId);
    }
    return mockFoodAppAccounts;
  },

  getById: async (id: string): Promise<FoodAppAccount | undefined> => {
    await delay(200);
    return mockFoodAppAccounts.find(a => a.id === id);
  },

  create: async (data: FoodAppAccountFormData): Promise<FoodAppAccount> => {
    await delay(500);
    const newAccount: FoodAppAccount = {
      id: String(mockFoodAppAccounts.length + 1),
      branchId: data.branchId,
      platform: data.platform,
      username: data.username,
      storeId: `STORE_${Date.now()}`,
      storeName: `Store ${data.username}`,
      isActive: true,
      lastSyncAt: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockFoodAppAccounts.push(newAccount);
    return newAccount;
  },

  update: async (id: string, data: Partial<FoodAppAccount>): Promise<FoodAppAccount> => {
    await delay(500);
    const index = mockFoodAppAccounts.findIndex(a => a.id === id);
    if (index === -1) throw new Error('Account not found');
    mockFoodAppAccounts[index] = {
      ...mockFoodAppAccounts[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    return mockFoodAppAccounts[index];
  },

  delete: async (id: string): Promise<void> => {
    await delay(500);
    const index = mockFoodAppAccounts.findIndex(a => a.id === id);
    if (index !== -1) {
      mockFoodAppAccounts.splice(index, 1);
    }
  },

  toggleActive: async (id: string): Promise<FoodAppAccount> => {
    await delay(300);
    const index = mockFoodAppAccounts.findIndex(a => a.id === id);
    if (index === -1) throw new Error('Account not found');
    mockFoodAppAccounts[index].isActive = !mockFoodAppAccounts[index].isActive;
    mockFoodAppAccounts[index].updatedAt = new Date().toISOString();
    return mockFoodAppAccounts[index];
  },

  syncNow: async (id: string): Promise<void> => {
    await delay(2000);
    const index = mockFoodAppAccounts.findIndex(a => a.id === id);
    if (index !== -1) {
      mockFoodAppAccounts[index].lastSyncAt = new Date().toISOString();
    }
  },
};

// ============ MENU ITEM API ============
export const menuItemApi = {
  getAll: async (branchId?: string): Promise<MenuItem[]> => {
    await delay(300);
    if (branchId) {
      return mockMenuItems.filter(m => m.branchId === branchId);
    }
    return mockMenuItems;
  },

  getById: async (id: string): Promise<MenuItem | undefined> => {
    await delay(200);
    return mockMenuItems.find(m => m.id === id);
  },
};

// ============ MENU MAPPING API ============
export const menuMappingApi = {
  getAll: async (foodAppAccountId?: string): Promise<MenuMapping[]> => {
    await delay(300);
    if (foodAppAccountId) {
      return mockMenuMappings.filter(m => m.foodAppAccountId === foodAppAccountId);
    }
    return mockMenuMappings;
  },

  create: async (data: MenuMappingFormData): Promise<MenuMapping> => {
    await delay(500);
    const menuItem = mockMenuItems.find(m => m.id === data.menuItemId);
    const foodAppAccount = mockFoodAppAccounts.find(a => a.id === data.foodAppAccountId);

    const newMapping: MenuMapping = {
      id: String(mockMenuMappings.length + 1),
      ...data,
      menuItem,
      foodAppAccount,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockMenuMappings.push(newMapping);
    return newMapping;
  },

  update: async (id: string, data: Partial<MenuMappingFormData>): Promise<MenuMapping> => {
    await delay(500);
    const index = mockMenuMappings.findIndex(m => m.id === id);
    if (index === -1) throw new Error('Mapping not found');
    mockMenuMappings[index] = {
      ...mockMenuMappings[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    return mockMenuMappings[index];
  },

  delete: async (id: string): Promise<void> => {
    await delay(500);
    const index = mockMenuMappings.findIndex(m => m.id === id);
    if (index !== -1) {
      mockMenuMappings.splice(index, 1);
    }
  },
};

// ============ ORDER API ============
export const orderApi = {
  getAll: async (filter?: OrderFilter): Promise<PaginatedResponse<Order>> => {
    await delay(300);
    let orders = [...mockOrders];

    if (filter) {
      if (filter.branchId) {
        orders = orders.filter(o => o.branchId === filter.branchId);
      }
      if (filter.platform) {
        orders = orders.filter(o => o.platform === filter.platform);
      }
      if (filter.status) {
        orders = orders.filter(o => o.status === filter.status);
      }
      if (filter.orderType) {
        orders = orders.filter(o => o.orderType === filter.orderType);
      }
      if (filter.search) {
        const search = filter.search.toLowerCase();
        orders = orders.filter(o =>
          o.externalOrderId.toLowerCase().includes(search) ||
          o.customerName.toLowerCase().includes(search) ||
          o.customerPhone.includes(search)
        );
      }
    }

    const page = filter?.page || 1;
    const pageSize = filter?.pageSize || 10;
    const total = orders.length;
    const totalPages = Math.ceil(total / pageSize);
    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    return {
      items: orders.slice(start, end),
      total,
      page,
      pageSize,
      totalPages,
    };
  },

  getById: async (id: string): Promise<Order | undefined> => {
    await delay(200);
    return mockOrders.find(o => o.id === id);
  },

  updateStatus: async (id: string, status: OrderStatus): Promise<Order> => {
    await delay(500);
    const index = mockOrders.findIndex(o => o.id === id);
    if (index === -1) throw new Error('Order not found');

    mockOrders[index].status = status;
    mockOrders[index].updatedAt = new Date().toISOString();

    if (status === OrderStatus.CONFIRMED) {
      mockOrders[index].confirmedAt = new Date().toISOString();
    } else if (status === OrderStatus.COMPLETED) {
      mockOrders[index].completedAt = new Date().toISOString();
    } else if (status === OrderStatus.CANCELLED) {
      mockOrders[index].cancelledAt = new Date().toISOString();
    }

    return mockOrders[index];
  },

  printOrder: async (id: string, type: 'bill' | 'items' | 'labels'): Promise<void> => {
    await delay(1000);
    const index = mockOrders.findIndex(o => o.id === id);
    if (index !== -1) {
      if (type === 'bill') {
        mockOrders[index].printStatus.billPrinted = true;
      } else if (type === 'items') {
        mockOrders[index].printStatus.itemsPrinted = true;
      } else if (type === 'labels') {
        mockOrders[index].printStatus.labelsPrinted = true;
      }
    }
  },

  getNewOrdersCount: async (branchId?: string): Promise<number> => {
    await delay(100);
    let orders = mockOrders.filter(o => o.status === OrderStatus.NEW);
    if (branchId) {
      orders = orders.filter(o => o.branchId === branchId);
    }
    return orders.length;
  },
};

// ============ ORDER CONFIG API ============
export const orderConfigApi = {
  getByBranch: async (branchId: string): Promise<OrderConfig | undefined> => {
    await delay(200);
    return mockOrderConfigs.find(c => c.branchId === branchId);
  },

  update: async (branchId: string, data: Partial<OrderConfig>): Promise<OrderConfig> => {
    await delay(500);
    const index = mockOrderConfigs.findIndex(c => c.branchId === branchId);
    if (index === -1) {
      // Create new config
      const newConfig: OrderConfig = {
        id: String(mockOrderConfigs.length + 1),
        branchId,
        autoConfirm: false,
        autoConfirmDelay: 30,
        printBill: true,
        printItems: true,
        printLabels: false,
        notificationSettings: {
          soundEnabled: true,
          soundFile: 'new_order.mp3',
          pushEnabled: false,
        },
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      mockOrderConfigs.push(newConfig);
      return newConfig;
    }

    mockOrderConfigs[index] = {
      ...mockOrderConfigs[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    return mockOrderConfigs[index];
  },
};

// ============ DASHBOARD API ============
export const dashboardApi = {
  getStats: async (branchId?: string): Promise<DashboardStats> => {
    await delay(500);
    // In real implementation, filter by branchId
    return mockDashboardStats;
  },
};

// ============ REPORT API ============
export const reportApi = {
  getOrderReport: async (params: {
    branchId?: string;
    startDate: string;
    endDate: string;
  }): Promise<{
    totalOrders: number;
    totalRevenue: number;
    averageOrderValue: number;
    ordersByStatus: Record<OrderStatus, number>;
    ordersByPlatform: Record<string, number>;
  }> => {
    await delay(800);
    return {
      totalOrders: 1250,
      totalRevenue: 125000000,
      averageOrderValue: 100000,
      ordersByStatus: {
        [OrderStatus.NEW]: 5,
        [OrderStatus.CONFIRMED]: 45,
        [OrderStatus.COMPLETED]: 1150,
        [OrderStatus.CANCELLED]: 50,
      },
      ordersByPlatform: {
        grabfood: 500,
        shopeefood: 450,
        befood: 300,
      },
    };
  },

  exportReport: async (params: {
    branchId?: string;
    startDate: string;
    endDate: string;
    format: 'excel' | 'pdf';
  }): Promise<Blob> => {
    await delay(1500);
    // Mock export - in real implementation, return actual file
    return new Blob(['Mock report data'], { type: 'application/octet-stream' });
  },
};
