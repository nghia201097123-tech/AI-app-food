import React, { useState } from 'react';
import {
  Card,
  Row,
  Col,
  DatePicker,
  Button,
  Space,
  Typography,
  Table,
  Statistic,
  Select,
  Spin,
  message,
  Progress,
} from 'antd';
import {
  BarChartOutlined,
  DownloadOutlined,
  SearchOutlined,
  DollarOutlined,
  ShoppingCartOutlined,
  RiseOutlined,
  FileExcelOutlined,
  FilePdfOutlined,
} from '@ant-design/icons';
import { reportApi } from '../services/api';
import { OrderStatus, Platform } from '../types';
import {
  formatCurrency,
  getPlatformColor,
  getPlatformName,
  getStatusColor,
  getStatusName,
} from '../services/mockData';
import { useStore } from '../stores/useStore';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

interface ReportData {
  totalOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  ordersByStatus: Record<OrderStatus, number>;
  ordersByPlatform: Record<string, number>;
}

const Reports: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [dateRange, setDateRange] = useState<[string, string] | null>(null);

  const { selectedBranch } = useStore();

  const handleGenerateReport = async () => {
    if (!dateRange) {
      message.warning('Vui lòng chọn khoảng thời gian');
      return;
    }

    setLoading(true);
    try {
      const data = await reportApi.getOrderReport({
        branchId: selectedBranch?.id,
        startDate: dateRange[0],
        endDate: dateRange[1],
      });
      setReportData(data);
    } catch {
      message.error('Không thể tạo báo cáo');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async (format: 'excel' | 'pdf') => {
    if (!dateRange) {
      message.warning('Vui lòng chọn khoảng thời gian');
      return;
    }

    setExporting(true);
    try {
      const blob = await reportApi.exportReport({
        branchId: selectedBranch?.id,
        startDate: dateRange[0],
        endDate: dateRange[1],
        format,
      });

      // Download file
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `bao-cao-don-hang-${dateRange[0]}-${dateRange[1]}.${format === 'excel' ? 'xlsx' : 'pdf'}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      message.success('Xuất báo cáo thành công');
    } catch {
      message.error('Xuất báo cáo thất bại');
    } finally {
      setExporting(false);
    }
  };

  const platformData = reportData
    ? Object.entries(reportData.ordersByPlatform).map(([platform, orders]) => ({
        platform,
        orders,
        percentage: ((orders / reportData.totalOrders) * 100).toFixed(1),
      }))
    : [];

  const statusData = reportData
    ? Object.entries(reportData.ordersByStatus).map(([status, count]) => ({
        status: status as OrderStatus,
        count,
        percentage: ((count / reportData.totalOrders) * 100).toFixed(1),
      }))
    : [];

  const platformColumns = [
    {
      title: 'Nền tảng',
      dataIndex: 'platform',
      key: 'platform',
      render: (platform: string) => {
        const p = platform as Platform;
        return (
          <Space>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 2,
                backgroundColor: getPlatformColor(p),
              }}
            />
            <span>{getPlatformName(p)}</span>
          </Space>
        );
      },
    },
    {
      title: 'Số đơn',
      dataIndex: 'orders',
      key: 'orders',
      render: (orders: number) => <strong>{orders.toLocaleString()}</strong>,
    },
    {
      title: 'Tỷ lệ',
      dataIndex: 'percentage',
      key: 'percentage',
      render: (percentage: string, record: { platform: string; orders: number }) => (
        <Space direction="vertical" size={0} style={{ width: 150 }}>
          <Progress
            percent={parseFloat(percentage)}
            strokeColor={getPlatformColor(record.platform as Platform)}
            showInfo={false}
            size="small"
          />
          <Text type="secondary">{percentage}%</Text>
        </Space>
      ),
    },
  ];

  const statusColumns = [
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: OrderStatus) => (
        <Space>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 2,
              backgroundColor: getStatusColor(status),
            }}
          />
          <span>{getStatusName(status)}</span>
        </Space>
      ),
    },
    {
      title: 'Số đơn',
      dataIndex: 'count',
      key: 'count',
      render: (count: number) => <strong>{count.toLocaleString()}</strong>,
    },
    {
      title: 'Tỷ lệ',
      dataIndex: 'percentage',
      key: 'percentage',
      render: (percentage: string, record: { status: OrderStatus; count: number }) => (
        <Space direction="vertical" size={0} style={{ width: 150 }}>
          <Progress
            percent={parseFloat(percentage)}
            strokeColor={getStatusColor(record.status)}
            showInfo={false}
            size="small"
          />
          <Text type="secondary">{percentage}%</Text>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Title level={4} style={{ marginBottom: 24 }}>
        <BarChartOutlined /> Báo cáo thống kê
      </Title>

      {/* Filters */}
      <Card style={{ marginBottom: 24 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={8}>
            <Space direction="vertical" size={4} style={{ width: '100%' }}>
              <Text strong>Khoảng thời gian</Text>
              <RangePicker
                style={{ width: '100%' }}
                placeholder={['Từ ngày', 'Đến ngày']}
                onChange={(_, dateStrings) => {
                  if (dateStrings[0] && dateStrings[1]) {
                    setDateRange(dateStrings as [string, string]);
                  } else {
                    setDateRange(null);
                  }
                }}
              />
            </Space>
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Space direction="vertical" size={4} style={{ width: '100%' }}>
              <Text strong>Chi nhánh</Text>
              <Select
                style={{ width: '100%' }}
                value={selectedBranch?.id}
                disabled
                placeholder="Tất cả chi nhánh"
              />
            </Space>
          </Col>
          <Col xs={24} sm={24} md={12}>
            <Space style={{ marginTop: 22 }}>
              <Button
                type="primary"
                icon={<SearchOutlined />}
                onClick={handleGenerateReport}
                loading={loading}
              >
                Tạo báo cáo
              </Button>
              <Button
                icon={<FileExcelOutlined />}
                onClick={() => handleExport('excel')}
                loading={exporting}
                disabled={!reportData}
              >
                Xuất Excel
              </Button>
              <Button
                icon={<FilePdfOutlined />}
                onClick={() => handleExport('pdf')}
                loading={exporting}
                disabled={!reportData}
              >
                Xuất PDF
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Report Content */}
      {loading ? (
        <Card>
          <div style={{ textAlign: 'center', padding: 50 }}>
            <Spin size="large" />
            <div style={{ marginTop: 16 }}>Đang tạo báo cáo...</div>
          </div>
        </Card>
      ) : reportData ? (
        <>
          {/* Summary Stats */}
          <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
            <Col xs={24} sm={8}>
              <Card>
                <Statistic
                  title="Tổng đơn hàng"
                  value={reportData.totalOrders}
                  prefix={<ShoppingCartOutlined />}
                  valueStyle={{ color: '#1890ff' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card>
                <Statistic
                  title="Tổng doanh thu"
                  value={reportData.totalRevenue}
                  prefix={<DollarOutlined />}
                  valueStyle={{ color: '#52c41a' }}
                  formatter={(value) => formatCurrency(Number(value))}
                />
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card>
                <Statistic
                  title="Giá trị trung bình/đơn"
                  value={reportData.averageOrderValue}
                  prefix={<RiseOutlined />}
                  valueStyle={{ color: '#722ed1' }}
                  formatter={(value) => formatCurrency(Number(value))}
                />
              </Card>
            </Col>
          </Row>

          {/* Detailed Stats */}
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={12}>
              <Card title="Thống kê theo nền tảng">
                <Table
                  columns={platformColumns}
                  dataSource={platformData}
                  rowKey="platform"
                  pagination={false}
                  size="small"
                />
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card title="Thống kê theo trạng thái">
                <Table
                  columns={statusColumns}
                  dataSource={statusData}
                  rowKey="status"
                  pagination={false}
                  size="small"
                />
              </Card>
            </Col>
          </Row>

          {/* Charts placeholder */}
          <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
            <Col span={24}>
              <Card title="Biểu đồ doanh thu theo ngày">
                <div
                  style={{
                    height: 300,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#fafafa',
                    borderRadius: 8,
                  }}
                >
                  <Text type="secondary">
                    Biểu đồ sẽ được hiển thị ở đây (cần tích hợp thư viện chart như Recharts, Chart.js)
                  </Text>
                </div>
              </Card>
            </Col>
          </Row>
        </>
      ) : (
        <Card>
          <div style={{ textAlign: 'center', padding: 50 }}>
            <BarChartOutlined style={{ fontSize: 48, color: '#d9d9d9' }} />
            <div style={{ marginTop: 16 }}>
              <Text type="secondary">
                Chọn khoảng thời gian và nhấn "Tạo báo cáo" để xem thống kê
              </Text>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Reports;
