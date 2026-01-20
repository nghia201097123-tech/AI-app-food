// ============ ENUMS ============
export enum Platform {
  BEFOOD = 'befood',
  SHOPEEFOOD = 'shopeefood',
  GRABFOOD = 'grabfood',
}

export enum OrderStatus {
  NEW = 'new',
  CONFIRMED = 'confirmed',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum OrderType {
  NORMAL = 'normal',
  PRE_ORDER = 'pre_order',
}

// ============ ENTITIES ============
export interface Tenant {
  id: string;
  name: string;
  phone: string;
  email: string;
  subscriptionPlan: string;
  createdAt: string;
  updatedAt: string;
}

export interface Branch {
  id: string;
  tenantId: string;
  name: string;
  address: string;
  phone: string;
  isActive: boolean;
  printConfig: PrintConfig;
  createdAt: string;
  updatedAt: string;
}

export interface PrintConfig {
  printBill: boolean;
  printItems: boolean;
  printLabels: boolean;
  printerName?: string;
}

export interface FoodAppAccount {
  id: string;
  branchId: string;
  platform: Platform;
  username: string;
  storeId: string;
  storeName: string;
  isActive: boolean;
  lastSyncAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface MenuItem {
  id: string;
  branchId: string;
  name: string;
  price: number;
  category: string;
  sku: string;
  ingredients: IngredientItem[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IngredientItem {
  ingredientId: string;
  ingredientName: string;
  quantity: number;
  unit: string;
}

export interface MenuMapping {
  id: string;
  menuItemId: string;
  menuItem?: MenuItem;
  foodAppAccountId: string;
  foodAppAccount?: FoodAppAccount;
  externalItemId: string;
  externalItemName: string;
  ratio: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  branchId: string;
  branch?: Branch;
  foodAppAccountId: string;
  foodAppAccount?: FoodAppAccount;
  externalOrderId: string;
  platform: Platform;
  orderType: OrderType;
  status: OrderStatus;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  note: string;
  scheduledTime: string | null;
  confirmedAt: string | null;
  completedAt: string | null;
  cancelledAt: string | null;
  printStatus: PrintStatus;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export interface PrintStatus {
  billPrinted: boolean;
  itemsPrinted: boolean;
  labelsPrinted: boolean;
}

export interface OrderItem {
  id: string;
  orderId: string;
  menuMappingId: string | null;
  menuMapping?: MenuMapping;
  externalItemId: string;
  itemName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  options: OrderItemOption[];
  note: string;
}

export interface OrderItemOption {
  name: string;
  value: string;
  price: number;
}

export interface OrderConfig {
  id: string;
  branchId: string;
  autoConfirm: boolean;
  autoConfirmDelay: number;
  printBill: boolean;
  printItems: boolean;
  printLabels: boolean;
  notificationSettings: NotificationSettings;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationSettings {
  soundEnabled: boolean;
  soundFile: string;
  pushEnabled: boolean;
}

export interface SyncLog {
  id: string;
  foodAppAccountId: string;
  foodAppAccount?: FoodAppAccount;
  syncType: string;
  status: 'success' | 'failed';
  errorMessage: string | null;
  ordersFetched: number;
  createdAt: string;
}

// ============ API RESPONSE ============
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ============ DASHBOARD STATS ============
export interface DashboardStats {
  todayOrders: number;
  todayRevenue: number;
  pendingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  ordersByPlatform: PlatformStats[];
  recentOrders: Order[];
  hourlyOrders: HourlyOrderStats[];
}

export interface PlatformStats {
  platform: Platform;
  orders: number;
  revenue: number;
}

export interface HourlyOrderStats {
  hour: number;
  orders: number;
  revenue: number;
}

// ============ FILTERS ============
export interface OrderFilter {
  branchId?: string;
  platform?: Platform;
  status?: OrderStatus;
  orderType?: OrderType;
  startDate?: string;
  endDate?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

// ============ FORM DATA ============
export interface LoginFormData {
  email: string;
  password: string;
}

export interface FoodAppAccountFormData {
  branchId: string;
  platform: Platform;
  username: string;
  password: string;
}

export interface MenuMappingFormData {
  menuItemId: string;
  foodAppAccountId: string;
  externalItemId: string;
  externalItemName: string;
  ratio: number;
}

export interface BranchFormData {
  name: string;
  address: string;
  phone: string;
  isActive: boolean;
}
