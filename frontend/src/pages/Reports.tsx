import React, { useState } from 'react';
import {
  Card,
  Row,
  Col,
  Statistic,
  Typography,
  DatePicker,
  Select,
  Space,
  Table,
  Tag,
  Button,
  Divider,
} from 'antd';
import {
  BarChartOutlined,
  DollarOutlined,
  ShoppingCartOutlined,
  RiseOutlined,
  FallOutlined,
  DownloadOutlined,
  PrinterOutlined,
  FileExcelOutlined,
} from '@ant-design/icons';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import {
  formatCurrency,
  getPlatformColor,
  getPlatformName,
  getStatusColor,
  getStatusText,
} from '../mock/data';
import { FoodPlatform, OrderStatus } from '../types';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

const Reports: React.FC = () => {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs]>([
    dayjs().subtract(7, 'day'),
    dayjs(),
  ]);
  const [platformFilter, setPlatformFilter] = useState<FoodPlatform | undefined>();

  // Mock data cho báo cáo
  const reportData = {
    totalOrders: 1250,
    totalRevenue: 156250000,
    avgOrderValue: 125000,
    growthRate: 12.5,
    completionRate: 94.5,
    cancelRate: 5.5,
  };

  const revenueByDay = [
    { date: '10/01', revenue: 18500000, orders: 148 },
    { date: '11/01', revenue: 21200000, orders: 170 },
    { date: '12/01', revenue: 19800000, orders: 158 },
    { date: '13/01', revenue: 23500000, orders: 188 },
    { date: '14/01', revenue: 25100000, orders: 201 },
    { date: '15/01', revenue: 22300000, orders: 178 },
    { date: '16/01', revenue: 25850000, orders: 207 },
  ];

  const ordersByPlatform = [
    { name: 'GrabFood', value: 580, revenue: 72500000, color: getPlatformColor(FoodPlatform.GRABFOOD) },
    { name: 'ShopeeFood', value: 420, revenue: 52500000, color: getPlatformColor(FoodPlatform.SHOPEEFOOD) },
    { name: 'BeFood', value: 250, revenue: 31250000, color: getPlatformColor(FoodPlatform.BEFOOD) },
  ];

  const ordersByStatus = [
    { status: OrderStatus.COMPLETED, count: 1181, percentage: 94.5 },
    { status: OrderStatus.CANCELLED, count: 69, percentage: 5.5 },
  ];

  const topItems = [
    { rank: 1, name: 'Phở bò tái', quantity: 420, revenue: 23100000 },
    { rank: 2, name: 'Bún bò Huế', quantity: 310, revenue: 18600000 },
    { rank: 3, name: 'Cơm sườn bì chả', quantity: 285, revenue: 12825000 },
    { rank: 4, name: 'Phở gà', quantity: 245, revenue: 12250000 },
    { rank: 5, name: 'Cơm tấm sườn', quantity: 198, revenue: 7920000 },
  ];

  const hourlyData = [
    { hour: '6h', orders: 25 },
    { hour: '7h', orders: 45 },
    { hour: '8h', orders: 35 },
    { hour: '9h', orders: 28 },
    { hour: '10h', orders: 52 },
    { hour: '11h', orders: 125 },
    { hour: '12h', orders: 180 },
    { hour: '13h', orders: 95 },
    { hour: '14h', orders: 42 },
    { hour: '15h', orders: 38 },
    { hour: '16h', orders: 55 },
    { hour: '17h', orders: 85 },
    { hour: '18h', orders: 165 },
    { hour: '19h', orders: 145 },
    { hour: '20h', orders: 88 },
    { hour: '21h', orders: 47 },
  ];

  const topItemColumns = [
    {
      title: 'Hạng',
      dataIndex: 'rank',
      key: 'rank',
      width: 60,
      render: (rank: number) => (
        <Tag color={rank <= 3 ? 'gold' : 'default'}>{rank}</Tag>
      ),
    },
    {
      title: 'Món ăn',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Số lượng',
      dataIndex: 'quantity',
      key: 'quantity',
      render: (qty: number) => <Text strong>{qty}</Text>,
    },
    {
      title: 'Doanh thu',
      dataIndex: 'revenue',
      key: 'revenue',
      render: (revenue: number) => (
        <Text strong style={{ color: '#52c41a' }}>
          {formatCurrency(revenue)}
        </Text>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={4} style={{ margin: 0 }}>
          <BarChartOutlined /> Báo cáo thống kê
        </Title>
        <Space>
          <RangePicker
            value={dateRange}
            onChange={(dates) => dates && setDateRange(dates as [dayjs.Dayjs, dayjs.Dayjs])}
            format="DD/MM/YYYY"
          />
          <Select
            placeholder="Tất cả nền tảng"
            style={{ width: 150 }}
            allowClear
            value={platformFilter}
            onChange={setPlatformFilter}
            options={[
              { value: FoodPlatform.GRABFOOD, label: 'GrabFood' },
              { value: FoodPlatform.SHOPEEFOOD, label: 'ShopeeFood' },
              { value: FoodPlatform.BEFOOD, label: 'BeFood' },
            ]}
          />
          <Button icon={<FileExcelOutlined />}>Xuất Excel</Button>
          <Button icon={<PrinterOutlined />}>In báo cáo</Button>
        </Space>
      </div>

      {/* Summary Cards */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Tổng đơn hàng"
              value={reportData.totalOrders}
              prefix={<ShoppingCartOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
            <div style={{ marginTop: 8 }}>
              <Text type="secondary">
                <RiseOutlined style={{ color: '#52c41a' }} /> +{reportData.growthRate}% so với kỳ trước
              </Text>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Tổng doanh thu"
              value={reportData.totalRevenue}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#52c41a' }}
              formatter={(value) => formatCurrency(value as number)}
            />
            <div style={{ marginTop: 8 }}>
              <Text type="secondary">
                <RiseOutlined style={{ color: '#52c41a' }} /> +8.5% so với kỳ trước
              </Text>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Giá trị TB/đơn"
              value={reportData.avgOrderValue}
              valueStyle={{ color: '#722ed1' }}
              formatter={(value) => formatCurrency(value as number)}
            />
            <div style={{ marginTop: 8 }}>
              <Text type="secondary">
                <RiseOutlined style={{ color: '#52c41a' }} /> +3.2% so với kỳ trước
              </Text>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Tỷ lệ hoàn thành"
              value={reportData.completionRate}
              suffix="%"
              valueStyle={{ color: '#52c41a' }}
            />
            <div style={{ marginTop: 8 }}>
              <Text type="secondary">
                Huỷ: <Text style={{ color: '#ff4d4f' }}>{reportData.cancelRate}%</Text>
              </Text>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Charts Row 1 */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={16}>
          <Card title="Doanh thu theo ngày">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueByDay}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis yAxisId="left" tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`} />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip
                  formatter={(value, name) => [
                    name === 'revenue' ? formatCurrency(value as number) : value,
                    name === 'revenue' ? 'Doanh thu' : 'Đơn hàng',
                  ]}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="revenue" fill="#1890ff" name="Doanh thu" />
                <Line yAxisId="right" type="monotone" dataKey="orders" stroke="#52c41a" name="Đơn hàng" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Phân bổ theo nền tảng">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={ordersByPlatform}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                >
                  {ordersByPlatform.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} đơn`, 'Số đơn']} />
              </PieChart>
            </ResponsiveContainer>
            <Divider style={{ margin: '12px 0' }} />
            {ordersByPlatform.map((item) => (
              <div
                key={item.name}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <Space>
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      backgroundColor: item.color,
                      borderRadius: 2,
                    }}
                  />
                  <Text>{item.name}</Text>
                </Space>
                <Text strong>{formatCurrency(item.revenue)}</Text>
              </div>
            ))}
          </Card>
        </Col>
      </Row>

      {/* Charts Row 2 */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={12}>
          <Card title="Đơn hàng theo giờ">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value} đơn`, 'Số đơn']} />
                <Bar dataKey="orders" fill="#722ed1" />
              </BarChart>
            </ResponsiveContainer>
            <div style={{ marginTop: 12, textAlign: 'center' }}>
              <Text type="secondary">
                Giờ cao điểm: <Text strong>12h</Text> ({hourlyData.find((h) => h.hour === '12h')?.orders} đơn)
                và <Text strong>18h</Text> ({hourlyData.find((h) => h.hour === '18h')?.orders} đơn)
              </Text>
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Top món bán chạy">
            <Table
              columns={topItemColumns}
              dataSource={topItems}
              rowKey="rank"
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
      </Row>

      {/* Status Summary */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24}>
          <Card title="Thống kê theo trạng thái">
            <Row gutter={16}>
              {ordersByStatus.map((item) => (
                <Col xs={12} sm={6} key={item.status}>
                  <Card
                    size="small"
                    style={{ textAlign: 'center', borderColor: getStatusColor(item.status) }}
                  >
                    <Tag color={getStatusColor(item.status)}>{getStatusText(item.status)}</Tag>
                    <Title level={3} style={{ margin: '8px 0 0 0' }}>
                      {item.count}
                    </Title>
                    <Text type="secondary">{item.percentage}%</Text>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Reports;
