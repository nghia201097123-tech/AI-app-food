import React from 'react';
import { Row, Col, Card, Statistic, Table, Tag, Space, Typography, Progress } from 'antd';
import {
  ShoppingCartOutlined,
  DollarOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  RiseOutlined,
} from '@ant-design/icons';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import {
  mockDashboardStats,
  formatCurrency,
  getPlatformColor,
  getPlatformName,
  getStatusColor,
  getStatusText,
  getTimeAgo,
} from '../mock/data';
import { FoodPlatform, Order } from '../types';

const { Title, Text } = Typography;

const Dashboard: React.FC = () => {
  const stats = mockDashboardStats;

  const orderColumns = [
    {
      title: 'Mã đơn',
      dataIndex: 'platformOrderId',
      key: 'platformOrderId',
      render: (text: string, record: Order) => (
        <Space direction="vertical" size={0}>
          <Text strong>{text}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {getTimeAgo(record.platformCreatedAt)}
          </Text>
        </Space>
      ),
    },
    {
      title: 'Nền tảng',
      dataIndex: 'platform',
      key: 'platform',
      render: (platform: FoodPlatform) => (
        <Tag color={getPlatformColor(platform)}>{getPlatformName(platform)}</Tag>
      ),
    },
    {
      title: 'Khách hàng',
      dataIndex: 'customerName',
      key: 'customerName',
    },
    {
      title: 'Tổng tiền',
      dataIndex: 'total',
      key: 'total',
      render: (total: number) => <Text strong>{formatCurrency(total)}</Text>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={getStatusColor(status as any)}>{getStatusText(status as any)}</Tag>
      ),
    },
  ];

  const platformData = stats.ordersByPlatform.map((item) => ({
    name: getPlatformName(item.platform),
    value: item.count,
    revenue: item.revenue,
    color: getPlatformColor(item.platform),
  }));

  return (
    <div>
      <Title level={4} style={{ marginBottom: 24 }}>
        Tổng quan hôm nay
      </Title>

      {/* Stats Cards */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Tổng đơn hàng"
              value={stats.todayOrders}
              prefix={<ShoppingCartOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
            <div style={{ marginTop: 8 }}>
              <Text type="secondary">
                <RiseOutlined style={{ color: '#52c41a' }} /> +12% so với hôm qua
              </Text>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Doanh thu"
              value={stats.todayRevenue}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#52c41a' }}
              formatter={(value) => formatCurrency(value as number)}
            />
            <div style={{ marginTop: 8 }}>
              <Text type="secondary">
                <RiseOutlined style={{ color: '#52c41a' }} /> +8% so với hôm qua
              </Text>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Đơn chờ xử lý"
              value={stats.pendingOrders}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
            <Progress
              percent={Math.round((stats.pendingOrders / stats.todayOrders) * 100)}
              size="small"
              status="active"
              strokeColor="#faad14"
              showInfo={false}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Tỷ lệ hoàn thành"
              value={Math.round((stats.completedOrders / stats.todayOrders) * 100)}
              suffix="%"
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
            <Space style={{ marginTop: 8 }}>
              <Text type="secondary">
                <CheckCircleOutlined style={{ color: '#52c41a' }} /> {stats.completedOrders}
              </Text>
              <Text type="secondary">
                <CloseCircleOutlined style={{ color: '#ff4d4f' }} /> {stats.cancelledOrders}
              </Text>
            </Space>
          </Card>
        </Col>
      </Row>

      {/* Charts */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={16}>
          <Card title="Đơn hàng theo giờ">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={stats.ordersByHour}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" tickFormatter={(hour) => `${hour}h`} />
                <YAxis />
                <Tooltip
                  formatter={(value) => [value, 'Đơn hàng']}
                  labelFormatter={(label) => `${label}:00`}
                />
                <Area
                  type="monotone"
                  dataKey="count"
                  stroke="#1890ff"
                  fill="#1890ff"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Phân bổ theo nền tảng">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={platformData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                >
                  {platformData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [value, 'Đơn hàng']} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ marginTop: 16 }}>
              {platformData.map((item) => (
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
            </div>
          </Card>
        </Col>
      </Row>

      {/* Recent Orders */}
      <Card title="Đơn hàng gần đây" style={{ marginTop: 16 }}>
        <Table
          columns={orderColumns}
          dataSource={stats.recentOrders}
          rowKey="id"
          pagination={false}
          size="middle"
        />
      </Card>
    </div>
  );
};

export default Dashboard;
