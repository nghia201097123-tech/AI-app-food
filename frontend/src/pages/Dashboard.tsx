import React, { useEffect, useState } from 'react';
import {
  Row,
  Col,
  Card,
  Statistic,
  Table,
  Tag,
  Space,
  Typography,
  Spin,
} from 'antd';
import {
  ShoppingCartOutlined,
  DollarOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';
import { dashboardApi } from '../services/api';
import { DashboardStats, Order, Platform, OrderStatus } from '../types';
import {
  getPlatformColor,
  getPlatformName,
  getStatusColor,
  getStatusName,
  formatCurrency,
  formatTime,
} from '../services/mockData';
import { useStore } from '../stores/useStore';

const { Title } = Typography;

const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const { selectedBranch } = useStore();

  useEffect(() => {
    loadStats();
  }, [selectedBranch]);

  const loadStats = async () => {
    setLoading(true);
    try {
      const data = await dashboardApi.getStats(selectedBranch?.id);
      setStats(data);
    } finally {
      setLoading(false);
    }
  };

  const orderColumns = [
    {
      title: 'Mã đơn',
      dataIndex: 'externalOrderId',
      key: 'externalOrderId',
      render: (text: string) => (
        <span style={{ fontFamily: 'monospace', fontSize: 12 }}>{text}</span>
      ),
    },
    {
      title: 'Nền tảng',
      dataIndex: 'platform',
      key: 'platform',
      render: (platform: Platform) => (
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
      render: (total: number) => formatCurrency(total),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: OrderStatus) => (
        <Tag color={getStatusColor(status)}>{getStatusName(status)}</Tag>
      ),
    },
    {
      title: 'Thời gian',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (time: string) => formatTime(time),
    },
  ];

  if (loading || !stats) {
    return (
      <div style={{ textAlign: 'center', padding: 50 }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div>
      <Title level={4} style={{ marginBottom: 24 }}>
        Dashboard - {selectedBranch?.name || 'Tất cả chi nhánh'}
      </Title>

      {/* Stats Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Đơn hàng hôm nay"
              value={stats.todayOrders}
              prefix={<ShoppingCartOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Doanh thu hôm nay"
              value={stats.todayRevenue}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#52c41a' }}
              formatter={(value) => formatCurrency(Number(value))}
            />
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
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Đơn hoàn tất"
              value={stats.completedOrders}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Platform Stats */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} lg={16}>
          <Card title="Thống kê theo nền tảng">
            <Row gutter={16}>
              {stats.ordersByPlatform.map((item) => (
                <Col xs={24} sm={8} key={item.platform}>
                  <Card
                    size="small"
                    style={{
                      borderLeft: `4px solid ${getPlatformColor(item.platform)}`,
                    }}
                  >
                    <Space direction="vertical" size={0}>
                      <Tag color={getPlatformColor(item.platform)}>
                        {getPlatformName(item.platform)}
                      </Tag>
                      <div style={{ marginTop: 8 }}>
                        <strong>{item.orders}</strong> đơn
                      </div>
                      <div style={{ color: '#52c41a' }}>
                        {formatCurrency(item.revenue)}
                      </div>
                    </Space>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="Tỷ lệ đơn hàng">
            <Row gutter={[8, 16]}>
              <Col span={12}>
                <Statistic
                  title={<><CheckCircleOutlined /> Hoàn tất</>}
                  value={stats.completedOrders}
                  valueStyle={{ color: '#52c41a', fontSize: 20 }}
                />
              </Col>
              <Col span={12}>
                <Statistic
                  title={<><CloseCircleOutlined /> Đã huỷ</>}
                  value={stats.cancelledOrders}
                  valueStyle={{ color: '#ff4d4f', fontSize: 20 }}
                />
              </Col>
            </Row>
            <div style={{ marginTop: 16 }}>
              <div
                style={{
                  height: 8,
                  background: '#f0f0f0',
                  borderRadius: 4,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${(stats.completedOrders / stats.todayOrders) * 100}%`,
                    background: '#52c41a',
                    borderRadius: 4,
                  }}
                />
              </div>
              <div style={{ marginTop: 4, fontSize: 12, color: '#666' }}>
                Tỷ lệ hoàn thành:{' '}
                {((stats.completedOrders / stats.todayOrders) * 100).toFixed(1)}%
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Recent Orders */}
      <Card title="Đơn hàng gần đây">
        <Table
          columns={orderColumns}
          dataSource={stats.recentOrders}
          rowKey="id"
          pagination={false}
          size="small"
        />
      </Card>
    </div>
  );
};

export default Dashboard;
