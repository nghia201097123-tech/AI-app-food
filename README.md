# Food Order Aggregator System

Hệ thống gom đơn từ các app food (GrabFood, ShopeeFood, BeFood) dành cho ngành F&B.

## Tính năng chính

- **Gom đơn tự động**: Pull đơn hàng từ các nền tảng food app mỗi 5 giây
- **Quản lý đa chi nhánh**: Liên kết nhiều chi nhánh với nhiều tài khoản app food
- **Xử lý đơn hàng**: Xác nhận tự động/thủ công, in bill, in món, in tem
- **Mapping món ăn**: Liên kết món giữa nhà hàng và app food để trừ định lượng
- **Đơn đặt trước**: Hỗ trợ đơn hàng bình thường và đơn đặt trước
- **Báo cáo thống kê**: Doanh thu, đơn hàng theo nền tảng, top món bán chạy
- **Scale lớn**: Hỗ trợ hàng chục nghìn khách hàng với queue-based processing

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18 + TypeScript + Vite + Ant Design |
| Backend | NestJS + TypeScript |
| Database | PostgreSQL 15 |
| Cache/Queue | Redis + Bull |
| ORM | TypeORM |
| API Docs | Swagger/OpenAPI |

## Cấu trúc dự án

```
AI-app-food/
├── frontend/                 # React Application
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom hooks
│   │   ├── services/        # API services
│   │   ├── stores/          # State management (Zustand)
│   │   ├── types/           # TypeScript types
│   │   └── layouts/         # Layout components
│   └── ...
│
├── backend/                  # NestJS Application
│   ├── src/
│   │   ├── modules/
│   │   │   ├── branch/      # Branch management
│   │   │   ├── food-app-account/  # Food app integration
│   │   │   ├── menu/        # Menu & mapping
│   │   │   ├── order/       # Order management
│   │   │   └── report/      # Reports
│   │   ├── database/        # Database entities
│   │   └── config/          # Configuration
│   └── ...
│
├── docs/                     # Documentation
└── docker-compose.yml        # Docker configuration
```

## Cài đặt và chạy

### Yêu cầu

- Node.js >= 18
- PostgreSQL >= 15
- Redis >= 7 (optional, cho queue)

### 1. Clone repository

```bash
git clone <repository-url>
cd AI-app-food
```

### 2. Chạy với Docker (Recommended)

```bash
docker-compose up -d
```

### 3. Chạy thủ công

#### Backend

```bash
cd backend
cp .env.example .env
# Chỉnh sửa .env với thông tin database của bạn
npm install
npm run start:dev
```

Backend sẽ chạy tại: http://localhost:3000
Swagger docs: http://localhost:3000/api/docs

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend sẽ chạy tại: http://localhost:5173

## Database Schema

### Các bảng chính

| Bảng | Mô tả |
|------|-------|
| tenants | Khách hàng (Nhà hàng/Chuỗi F&B) |
| branches | Chi nhánh của tenant |
| food_app_accounts | Tài khoản liên kết với app food |
| menu_items | Món ăn của nhà hàng |
| menu_mappings | Liên kết món giữa nhà hàng và app food |
| orders | Đơn hàng |
| order_items | Chi tiết đơn hàng |
| order_configs | Cấu hình xử lý đơn theo chi nhánh |
| sync_logs | Log đồng bộ đơn hàng |

## Trạng thái đơn hàng

```
Đơn mới (NEW) → Đã xác nhận (CONFIRMED) → Hoàn tất (COMPLETED)
                                        → Đã huỷ (CANCELLED)
```

## API Endpoints

### Branches
- `GET /api/branches` - Danh sách chi nhánh
- `POST /api/branches` - Tạo chi nhánh
- `GET /api/branches/:id/config` - Lấy cấu hình đơn hàng
- `PUT /api/branches/:id/config` - Cập nhật cấu hình

### Food App Accounts
- `GET /api/food-app-accounts` - Danh sách tài khoản
- `POST /api/food-app-accounts` - Thêm tài khoản
- `POST /api/food-app-accounts/:id/sync` - Đồng bộ ngay
- `POST /api/food-app-accounts/:id/toggle-active` - Bật/tắt

### Orders
- `GET /api/orders` - Danh sách đơn hàng (có filter)
- `GET /api/orders/dashboard` - Thống kê dashboard
- `PUT /api/orders/:id/status` - Cập nhật trạng thái
- `POST /api/orders/:id/print/:type` - In đơn

### Menu & Mapping
- `GET /api/menu/items` - Danh sách món ăn
- `GET /api/menu/mappings` - Danh sách mapping
- `POST /api/menu/mappings` - Tạo mapping

### Reports
- `GET /api/reports/orders` - Báo cáo đơn hàng
- `GET /api/reports/revenue-by-day` - Doanh thu theo ngày
- `GET /api/reports/top-selling` - Top món bán chạy

## Scaling Strategy

Hệ thống được thiết kế để hỗ trợ hàng chục nghìn khách hàng:

- **Queue-based Processing**: Sử dụng Bull + Redis để xử lý đồng bộ đơn hàng
- **Database Indexing**: Indexes trên các trường thường query
- **Connection Pooling**: PgBouncer cho PostgreSQL
- **Horizontal Scaling**: Backend stateless, có thể scale nhiều instances
- **Caching**: Redis cache cho dữ liệu thường truy cập

## License

MIT
