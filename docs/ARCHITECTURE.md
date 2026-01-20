# Kiến Trúc Hệ Thống Gom Đơn App Food

## 1. Tổng Quan Hệ Thống

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              FOOD ORDER AGGREGATOR                          │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐                     │
│  │   BeFood    │    │ ShopeeFood  │    │  GrabFood   │                     │
│  │    API      │    │    API      │    │    API      │                     │
│  └──────┬──────┘    └──────┬──────┘    └──────┬──────┘                     │
│         │                  │                  │                             │
│         └──────────────────┼──────────────────┘                             │
│                            │                                                │
│                            ▼                                                │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                     ORDER FETCHER SERVICE                            │   │
│  │  • Pull orders every 5s per customer                                 │   │
│  │  • Queue-based processing (Bull/Redis)                               │   │
│  │  • Rate limiting & retry mechanism                                   │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                            │                                                │
│                            ▼                                                │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                     ORDER PROCESSOR SERVICE                          │   │
│  │  • Order status management                                           │   │
│  │  • Auto/Manual confirmation                                          │   │
│  │  • Print bill/items/labels                                           │   │
│  │  • Menu item mapping & inventory deduction                           │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                            │                                                │
│                            ▼                                                │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐          │
│  │   PostgreSQL     │  │     Redis        │  │   File Storage   │          │
│  │   (Main DB)      │  │   (Cache/Queue)  │  │   (Reports)      │          │
│  └──────────────────┘  └──────────────────┘  └──────────────────┘          │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 2. Database Schema

### 2.1. Bảng Chính

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              DATABASE SCHEMA                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  TENANT (Khách hàng - Nhà hàng)                                            │
│  ├── id, name, phone, email                                                 │
│  ├── subscription_plan                                                      │
│  └── settings (JSON)                                                        │
│                                                                             │
│  BRANCH (Chi nhánh)                                                         │
│  ├── id, tenant_id, name, address                                          │
│  ├── phone, is_active                                                       │
│  └── print_config (JSON)                                                    │
│                                                                             │
│  FOOD_APP_ACCOUNT (Tài khoản App Food)                                     │
│  ├── id, branch_id, platform (befood/shopee/grab)                          │
│  ├── username, encrypted_password                                           │
│  ├── access_token, refresh_token                                           │
│  ├── store_id, store_name                                                  │
│  └── is_active, last_sync_at                                               │
│                                                                             │
│  MENU_ITEM (Món ăn nhà hàng)                                               │
│  ├── id, branch_id, name, price                                            │
│  ├── category, sku                                                         │
│  └── ingredients (JSON for inventory)                                       │
│                                                                             │
│  MENU_MAPPING (Liên kết món ăn)                                            │
│  ├── id, menu_item_id                                                      │
│  ├── food_app_account_id                                                   │
│  ├── external_item_id, external_item_name                                  │
│  └── ratio (tỷ lệ quy đổi)                                                 │
│                                                                             │
│  ORDER (Đơn hàng)                                                          │
│  ├── id, branch_id, food_app_account_id                                    │
│  ├── external_order_id, platform                                           │
│  ├── order_type (normal/pre_order)                                         │
│  ├── status (new/confirmed/completed/cancelled)                            │
│  ├── customer_name, customer_phone, customer_address                       │
│  ├── subtotal, discount, delivery_fee, total                               │
│  ├── note, scheduled_time (for pre-order)                                  │
│  ├── confirmed_at, completed_at, cancelled_at                              │
│  ├── print_status (JSON: bill, items, labels)                              │
│  └── created_at, updated_at                                                │
│                                                                             │
│  ORDER_ITEM (Chi tiết đơn hàng)                                            │
│  ├── id, order_id, menu_mapping_id                                         │
│  ├── external_item_id, item_name                                           │
│  ├── quantity, unit_price, total_price                                     │
│  ├── options (JSON: topping, size, etc.)                                   │
│  └── note                                                                   │
│                                                                             │
│  ORDER_CONFIG (Cấu hình xử lý đơn)                                         │
│  ├── id, branch_id                                                         │
│  ├── auto_confirm (boolean)                                                │
│  ├── auto_confirm_delay (seconds)                                          │
│  ├── print_bill, print_items, print_labels                                 │
│  └── notification_settings (JSON)                                          │
│                                                                             │
│  SYNC_LOG (Log đồng bộ)                                                    │
│  ├── id, food_app_account_id                                               │
│  ├── sync_type, status, error_message                                      │
│  └── orders_fetched, created_at                                            │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 3. Flow Xử Lý Đơn Hàng

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           ORDER PROCESSING FLOW                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  1. FETCH ORDERS (Every 5s per account)                                    │
│     ┌─────────┐    ┌─────────┐    ┌─────────┐                              │
│     │ Account │───▶│  Queue  │───▶│ Fetcher │                              │
│     │  List   │    │ (Redis) │    │ Worker  │                              │
│     └─────────┘    └─────────┘    └────┬────┘                              │
│                                        │                                    │
│  2. PROCESS NEW ORDERS                 ▼                                    │
│     ┌─────────────────────────────────────────────────────────────────┐    │
│     │  Check if order exists (by external_order_id)                   │    │
│     │  ├── EXISTS: Update status if changed                           │    │
│     │  └── NEW: Create order + order_items                            │    │
│     └─────────────────────────────────────────────────────────────────┘    │
│                                        │                                    │
│  3. AUTO CONFIRM (if configured)       ▼                                    │
│     ┌─────────────────────────────────────────────────────────────────┐    │
│     │  if (order_config.auto_confirm && order.status == 'new')        │    │
│     │  ├── Wait auto_confirm_delay seconds                            │    │
│     │  ├── Call Food App API to confirm                               │    │
│     │  └── Update order.status = 'confirmed'                          │    │
│     └─────────────────────────────────────────────────────────────────┘    │
│                                        │                                    │
│  4. PRINT (if configured)              ▼                                    │
│     ┌─────────────────────────────────────────────────────────────────┐    │
│     │  if (print_bill) → Generate & Print Bill                        │    │
│     │  if (print_items) → Generate & Print Kitchen Ticket             │    │
│     │  if (print_labels) → Generate & Print Labels                    │    │
│     └─────────────────────────────────────────────────────────────────┘    │
│                                        │                                    │
│  5. INVENTORY DEDUCTION                ▼                                    │
│     ┌─────────────────────────────────────────────────────────────────┐    │
│     │  For each order_item:                                           │    │
│     │  ├── Find menu_mapping → menu_item                              │    │
│     │  ├── Get ingredients from menu_item                             │    │
│     │  └── Deduct inventory (quantity * ratio)                        │    │
│     └─────────────────────────────────────────────────────────────────┘    │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 4. Scaling Strategy (Hàng chục nghìn khách hàng)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           SCALING ARCHITECTURE                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  LOAD BALANCER (nginx/HAProxy)                                             │
│         │                                                                   │
│         ▼                                                                   │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  API SERVERS (Horizontal Scaling)                                    │   │
│  │  ├── Server 1 ──┐                                                    │   │
│  │  ├── Server 2 ──┼──▶ Stateless, can scale to N instances            │   │
│  │  └── Server N ──┘                                                    │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│         │                                                                   │
│         ▼                                                                   │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  QUEUE WORKERS (Bull + Redis)                                        │   │
│  │  ├── Order Fetch Queue (partitioned by account_id)                   │   │
│  │  ├── Order Process Queue                                             │   │
│  │  ├── Print Queue                                                     │   │
│  │  └── Notification Queue                                              │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│         │                                                                   │
│         ▼                                                                   │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  DATABASE LAYER                                                      │   │
│  │  ├── PostgreSQL (Primary + Read Replicas)                           │   │
│  │  ├── Redis Cluster (Cache + Queue + Session)                        │   │
│  │  └── Connection Pooling (PgBouncer)                                 │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  CALCULATION:                                                              │
│  • 10,000 customers × 3 accounts/customer = 30,000 accounts                │
│  • 30,000 accounts × 1 fetch/5s = 6,000 requests/second                    │
│  • Solution: Queue-based with distributed workers                          │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 5. Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18 + TypeScript + Vite + TailwindCSS + Ant Design |
| Backend | NestJS + TypeScript |
| Database | PostgreSQL 15 |
| Cache/Queue | Redis + Bull |
| ORM | TypeORM |
| Authentication | JWT + Passport |
| API Docs | Swagger/OpenAPI |
| Containerization | Docker + Docker Compose |

## 6. Folder Structure

```
AI-app-food/
├── frontend/                 # React Application
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom hooks
│   │   ├── services/        # API services
│   │   ├── stores/          # State management
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Utility functions
│   └── ...
│
├── backend/                  # NestJS Application
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/        # Authentication
│   │   │   ├── tenant/      # Tenant management
│   │   │   ├── branch/      # Branch management
│   │   │   ├── food-app/    # Food app integration
│   │   │   ├── order/       # Order management
│   │   │   ├── menu/        # Menu & mapping
│   │   │   ├── sync/        # Order sync service
│   │   │   └── report/      # Reports
│   │   ├── common/          # Shared utilities
│   │   ├── config/          # Configuration
│   │   └── database/        # Database entities & migrations
│   └── ...
│
├── docs/                     # Documentation
└── docker-compose.yml        # Docker configuration
```
