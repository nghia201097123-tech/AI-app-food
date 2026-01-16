// Enum cho các nền tảng food app
export enum FoodPlatform {
  GRABFOOD = 'grabfood',
  SHOPEEFOOD = 'shopeefood',
  BEFOOD = 'befood',
}

// Enum cho trạng thái đơn hàng
export enum OrderStatus {
  NEW = 'new',
  CONFIRMED = 'confirmed',
  PREPARING = 'preparing',
  READY = 'ready',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

// Enum cho loại đơn hàng
export enum OrderType {
  NORMAL = 'normal',
  SCHEDULED = 'scheduled', // Đơn đặt trước
}

// Thông tin chi nhánh nhà hàng
export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Thông tin liên kết cửa hàng với platform
export interface StoreLink {
  id: string;
  branchId: string;
  branch?: Branch;
  platform: FoodPlatform;
  storeId: string;
  storeName: string;
  username: string;
  isActive: boolean;
  lastSyncAt: string;
  autoConfirm: boolean;
  autoPrintBill: boolean;
  autoPrintItem: boolean;
  autoPrintLabel: boolean;
  createdAt: string;
  updatedAt: string;
}

// Thông tin tài khoản liên kết
export interface PlatformAccount {
  id: string;
  platform: FoodPlatform;
  username: string;
  accessToken?: string;
  refreshToken?: string;
  tokenExpiry?: string;
  isConnected: boolean;
  lastLoginAt: string;
  createdAt: string;
}

// Món ăn trong menu nhà hàng
export interface MenuItem {
  id: string;
  branchId: string;
  name: string;
  price: number;
  category: string;
  isActive: boolean;
  stock: number;
  unit: string;
}

// Liên kết món ăn giữa nhà hàng và platform
export interface MenuMapping {
  id: string;
  menuItemId: string;
  menuItem?: MenuItem;
  platform: FoodPlatform;
  platformItemId: string;
  platformItemName: string;
  conversionRate: number; // Tỷ lệ quy đổi định lượng
  isActive: boolean;
}

// Chi tiết món trong đơn hàng
export interface OrderItem {
  id: string;
  orderId: string;
  platformItemId: string;
  platformItemName: string;
  menuItemId?: string;
  menuItem?: MenuItem;
  quantity: number;
  price: number;
  note?: string;
  options?: OrderItemOption[];
}

// Option của món (size, topping, etc.)
export interface OrderItemOption {
  name: string;
  value: string;
  price: number;
}

// Thông tin đơn hàng
export interface Order {
  id: string;
  platformOrderId: string;
  platform: FoodPlatform;
  storeLinkId: string;
  storeLink?: StoreLink;
  branchId: string;
  branch?: Branch;

  // Thông tin khách hàng
  customerName: string;
  customerPhone: string;
  customerAddress: string;

  // Thông tin đơn hàng
  status: OrderStatus;
  orderType: OrderType;
  scheduledTime?: string; // Thời gian đặt trước

  // Chi tiết đơn
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;

  // Ghi chú
  note?: string;

  // Thông tin in ấn
  isPrintedBill: boolean;
  isPrintedItem: boolean;
  isPrintedLabel: boolean;

  // Thời gian
  platformCreatedAt: string;
  confirmedAt?: string;
  completedAt?: string;
  cancelledAt?: string;
  cancelReason?: string;
  createdAt: string;
  updatedAt: string;
}

// Cấu hình cửa hàng
export interface StoreConfig {
  id: string;
  storeLinkId: string;
  autoConfirm: boolean;
  autoConfirmDelay: number; // Giây
  autoPrintBill: boolean;
  autoPrintItem: boolean;
  autoPrintLabel: boolean;
  notifyNewOrder: boolean;
  notifySound: string;
}

// Thống kê dashboard
export interface DashboardStats {
  todayOrders: number;
  todayRevenue: number;
  pendingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  avgOrderValue: number;
  ordersByPlatform: {
    platform: FoodPlatform;
    count: number;
    revenue: number;
  }[];
  ordersByHour: {
    hour: number;
    count: number;
  }[];
  recentOrders: Order[];
}

// Báo cáo
export interface ReportFilter {
  startDate: string;
  endDate: string;
  platform?: FoodPlatform;
  branchId?: string;
  status?: OrderStatus;
}

export interface ReportData {
  totalOrders: number;
  totalRevenue: number;
  avgOrderValue: number;
  ordersByStatus: { status: OrderStatus; count: number }[];
  ordersByPlatform: { platform: FoodPlatform; count: number; revenue: number }[];
  ordersByDay: { date: string; count: number; revenue: number }[];
  topItems: { name: string; quantity: number; revenue: number }[];
}
