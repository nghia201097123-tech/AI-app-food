import React, { useState } from 'react';
import {
  Card,
  Table,
  Tag,
  Space,
  Button,
  Typography,
  Tabs,
  Badge,
  Modal,
  Descriptions,
  List,
  Divider,
  Select,
  Input,
  DatePicker,
  Row,
  Col,
  message,
  Dropdown,
  Tooltip,
} from 'antd';
import {
  PrinterOutlined,
  CheckOutlined,
  CloseOutlined,
  EyeOutlined,
  SearchOutlined,
  FilterOutlined,
  ReloadOutlined,
  MoreOutlined,
  BellOutlined,
  ClockCircleOutlined,
  CalendarOutlined,
} from '@ant-design/icons';
import {
  mockOrders,
  formatCurrency,
  getPlatformColor,
  getPlatformName,
  getStatusColor,
  getStatusText,
  getTimeAgo,
  formatDateTime,
  formatTime,
} from '../mock/data';
import { Order, OrderStatus, FoodPlatform, OrderType } from '../types';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

const Orders: React.FC = () => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchText, setSearchText] = useState('');
  const [platformFilter, setPlatformFilter] = useState<FoodPlatform | undefined>();

  const getFilteredOrders = () => {
    let filtered = [...mockOrders];

    // Filter by tab (status)
    if (activeTab !== 'all') {
      filtered = filtered.filter((order) => order.status === activeTab);
    }

    // Filter by search
    if (searchText) {
      const search = searchText.toLowerCase();
      filtered = filtered.filter(
        (order) =>
          order.platformOrderId.toLowerCase().includes(search) ||
          order.customerName.toLowerCase().includes(search) ||
          order.customerPhone.includes(search)
      );
    }

    // Filter by platform
    if (platformFilter) {
      filtered = filtered.filter((order) => order.platform === platformFilter);
    }

    return filtered;
  };

  const handleConfirmOrder = (order: Order) => {
    message.success(`Đã xác nhận đơn hàng ${order.platformOrderId}`);
  };

  const handleCancelOrder = (order: Order) => {
    Modal.confirm({
      title: 'Xác nhận huỷ đơn',
      content: `Bạn có chắc muốn huỷ đơn hàng ${order.platformOrderId}?`,
      okText: 'Huỷ đơn',
      okType: 'danger',
      cancelText: 'Không',
      onOk: () => {
        message.success(`Đã huỷ đơn hàng ${order.platformOrderId}`);
      },
    });
  };

  const handlePrint = (order: Order, type: 'bill' | 'item' | 'label') => {
    const typeText = type === 'bill' ? 'hoá đơn' : type === 'item' ? 'phiếu món' : 'tem';
    message.success(`Đang in ${typeText} cho đơn ${order.platformOrderId}`);
  };

  const showOrderDetail = (order: Order) => {
    setSelectedOrder(order);
    setIsModalVisible(true);
  };

  const columns = [
    {
      title: 'Mã đơn hàng',
      dataIndex: 'platformOrderId',
      key: 'platformOrderId',
      render: (text: string, record: Order) => (
        <Space direction="vertical" size={0}>
          <Space>
            <Text strong style={{ cursor: 'pointer', color: '#1890ff' }} onClick={() => showOrderDetail(record)}>
              {text}
            </Text>
            {record.orderType === OrderType.SCHEDULED && (
              <Tooltip title={`Đặt trước: ${formatDateTime(record.scheduledTime!)}`}>
                <Tag color="purple" icon={<CalendarOutlined />}>
                  Đặt trước
                </Tag>
              </Tooltip>
            )}
          </Space>
          <Text type="secondary" style={{ fontSize: 12 }}>
            <ClockCircleOutlined /> {getTimeAgo(record.platformCreatedAt)}
          </Text>
        </Space>
      ),
    },
    {
      title: 'Nền tảng',
      dataIndex: 'platform',
      key: 'platform',
      width: 120,
      render: (platform: FoodPlatform) => (
        <Tag color={getPlatformColor(platform)} style={{ margin: 0 }}>
          {getPlatformName(platform)}
        </Tag>
      ),
    },
    {
      title: 'Chi nhánh',
      dataIndex: ['branch', 'name'],
      key: 'branch',
      width: 180,
      render: (name: string) => <Text ellipsis style={{ maxWidth: 150 }}>{name}</Text>,
    },
    {
      title: 'Khách hàng',
      key: 'customer',
      render: (_: any, record: Order) => (
        <Space direction="vertical" size={0}>
          <Text strong>{record.customerName}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {record.customerPhone}
          </Text>
        </Space>
      ),
    },
    {
      title: 'Món',
      key: 'items',
      width: 250,
      render: (_: any, record: Order) => (
        <Space direction="vertical" size={0}>
          {record.items.slice(0, 2).map((item) => (
            <Text key={item.id} style={{ fontSize: 13 }}>
              {item.quantity}x {item.platformItemName}
            </Text>
          ))}
          {record.items.length > 2 && (
            <Text type="secondary" style={{ fontSize: 12 }}>
              +{record.items.length - 2} món khác
            </Text>
          )}
        </Space>
      ),
    },
    {
      title: 'Tổng tiền',
      dataIndex: 'total',
      key: 'total',
      width: 120,
      render: (total: number) => <Text strong>{formatCurrency(total)}</Text>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (status: OrderStatus) => (
        <Tag color={getStatusColor(status)}>{getStatusText(status)}</Tag>
      ),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 180,
      fixed: 'right' as const,
      render: (_: any, record: Order) => {
        const printMenuItems = [
          { key: 'bill', label: 'In hoá đơn', onClick: () => handlePrint(record, 'bill') },
          { key: 'item', label: 'In phiếu món', onClick: () => handlePrint(record, 'item') },
          { key: 'label', label: 'In tem', onClick: () => handlePrint(record, 'label') },
        ];

        const moreMenuItems = [
          { key: 'view', label: 'Xem chi tiết', icon: <EyeOutlined />, onClick: () => showOrderDetail(record) },
          ...(record.status === OrderStatus.NEW
            ? [
                { key: 'confirm', label: 'Xác nhận đơn', icon: <CheckOutlined />, onClick: () => handleConfirmOrder(record) },
                { key: 'cancel', label: 'Huỷ đơn', icon: <CloseOutlined />, danger: true, onClick: () => handleCancelOrder(record) },
              ]
            : []),
        ];

        return (
          <Space>
            {record.status === OrderStatus.NEW && (
              <Button type="primary" size="small" icon={<CheckOutlined />} onClick={() => handleConfirmOrder(record)}>
                Xác nhận
              </Button>
            )}
            <Dropdown menu={{ items: printMenuItems }}>
              <Button size="small" icon={<PrinterOutlined />} />
            </Dropdown>
            <Dropdown menu={{ items: moreMenuItems }}>
              <Button size="small" icon={<MoreOutlined />} />
            </Dropdown>
          </Space>
        );
      },
    },
  ];

  const tabItems = [
    {
      key: 'all',
      label: (
        <Space>
          Tất cả
          <Badge count={mockOrders.length} style={{ backgroundColor: '#666' }} />
        </Space>
      ),
    },
    {
      key: OrderStatus.NEW,
      label: (
        <Space>
          Đơn mới
          <Badge count={mockOrders.filter((o) => o.status === OrderStatus.NEW).length} />
        </Space>
      ),
    },
    {
      key: OrderStatus.CONFIRMED,
      label: (
        <Space>
          Đã xác nhận
          <Badge count={mockOrders.filter((o) => o.status === OrderStatus.CONFIRMED).length} style={{ backgroundColor: '#52c41a' }} />
        </Space>
      ),
    },
    {
      key: OrderStatus.PREPARING,
      label: (
        <Space>
          Đang chuẩn bị
          <Badge count={mockOrders.filter((o) => o.status === OrderStatus.PREPARING).length} style={{ backgroundColor: '#faad14' }} />
        </Space>
      ),
    },
    {
      key: OrderStatus.COMPLETED,
      label: 'Hoàn tất',
    },
    {
      key: OrderStatus.CANCELLED,
      label: 'Đã huỷ',
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Title level={4} style={{ margin: 0 }}>
          Quản lý đơn hàng
        </Title>
        <Space>
          <Button icon={<BellOutlined />}>Thông báo</Button>
          <Button icon={<ReloadOutlined />} onClick={() => message.info('Đang tải lại...')}>
            Làm mới
          </Button>
        </Space>
      </div>

      <Card>
        {/* Filters */}
        <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
          <Col xs={24} sm={12} md={8}>
            <Input
              placeholder="Tìm mã đơn, tên khách, SĐT..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Select
              placeholder="Chọn nền tảng"
              style={{ width: '100%' }}
              allowClear
              value={platformFilter}
              onChange={setPlatformFilter}
              options={[
                { value: FoodPlatform.GRABFOOD, label: 'GrabFood' },
                { value: FoodPlatform.SHOPEEFOOD, label: 'ShopeeFood' },
                { value: FoodPlatform.BEFOOD, label: 'BeFood' },
              ]}
            />
          </Col>
          <Col xs={24} sm={12} md={6}>
            <RangePicker style={{ width: '100%' }} placeholder={['Từ ngày', 'Đến ngày']} />
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Button icon={<FilterOutlined />} block>
              Bộ lọc
            </Button>
          </Col>
        </Row>

        {/* Tabs */}
        <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} />

        {/* Table */}
        <Table
          columns={columns}
          dataSource={getFilteredOrders()}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Tổng ${total} đơn hàng`,
          }}
          scroll={{ x: 1200 }}
          rowClassName={(record) => (record.status === OrderStatus.NEW ? 'new-order-row' : '')}
        />
      </Card>

      {/* Order Detail Modal */}
      <Modal
        title={
          <Space>
            <span>Chi tiết đơn hàng</span>
            {selectedOrder && <Tag color={getPlatformColor(selectedOrder.platform)}>{getPlatformName(selectedOrder.platform)}</Tag>}
          </Space>
        }
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={
          selectedOrder && (
            <Space>
              <Button onClick={() => handlePrint(selectedOrder, 'bill')} icon={<PrinterOutlined />}>
                In hoá đơn
              </Button>
              <Button onClick={() => handlePrint(selectedOrder, 'item')} icon={<PrinterOutlined />}>
                In phiếu món
              </Button>
              {selectedOrder.status === OrderStatus.NEW && (
                <>
                  <Button danger onClick={() => handleCancelOrder(selectedOrder)} icon={<CloseOutlined />}>
                    Huỷ đơn
                  </Button>
                  <Button type="primary" onClick={() => handleConfirmOrder(selectedOrder)} icon={<CheckOutlined />}>
                    Xác nhận
                  </Button>
                </>
              )}
            </Space>
          )
        }
        width={700}
      >
        {selectedOrder && (
          <>
            <Descriptions bordered size="small" column={2}>
              <Descriptions.Item label="Mã đơn">{selectedOrder.platformOrderId}</Descriptions.Item>
              <Descriptions.Item label="Trạng thái">
                <Tag color={getStatusColor(selectedOrder.status)}>{getStatusText(selectedOrder.status)}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Chi nhánh">{selectedOrder.branch?.name}</Descriptions.Item>
              <Descriptions.Item label="Thời gian đặt">{formatDateTime(selectedOrder.platformCreatedAt)}</Descriptions.Item>
              {selectedOrder.orderType === OrderType.SCHEDULED && (
                <Descriptions.Item label="Thời gian giao" span={2}>
                  <Tag color="purple" icon={<CalendarOutlined />}>
                    {formatDateTime(selectedOrder.scheduledTime!)}
                  </Tag>
                </Descriptions.Item>
              )}
            </Descriptions>

            <Divider>Thông tin khách hàng</Divider>
            <Descriptions bordered size="small" column={1}>
              <Descriptions.Item label="Tên khách hàng">{selectedOrder.customerName}</Descriptions.Item>
              <Descriptions.Item label="Số điện thoại">{selectedOrder.customerPhone}</Descriptions.Item>
              <Descriptions.Item label="Địa chỉ">{selectedOrder.customerAddress}</Descriptions.Item>
            </Descriptions>

            <Divider>Chi tiết món</Divider>
            <List
              size="small"
              dataSource={selectedOrder.items}
              renderItem={(item) => (
                <List.Item>
                  <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                    <Space>
                      <Tag>{item.quantity}x</Tag>
                      <Text>{item.platformItemName}</Text>
                    </Space>
                    <Text strong>{formatCurrency(item.price * item.quantity)}</Text>
                  </Space>
                </List.Item>
              )}
            />

            <Divider />
            <div style={{ textAlign: 'right' }}>
              <Space direction="vertical" size={4} style={{ width: 200 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Text>Tạm tính:</Text>
                  <Text>{formatCurrency(selectedOrder.subtotal)}</Text>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Text>Phí giao hàng:</Text>
                  <Text>{formatCurrency(selectedOrder.deliveryFee)}</Text>
                </div>
                {selectedOrder.discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Text>Giảm giá:</Text>
                    <Text style={{ color: '#ff4d4f' }}>-{formatCurrency(selectedOrder.discount)}</Text>
                  </div>
                )}
                <Divider style={{ margin: '8px 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Text strong>Tổng cộng:</Text>
                  <Text strong style={{ fontSize: 16, color: '#1890ff' }}>
                    {formatCurrency(selectedOrder.total)}
                  </Text>
                </div>
              </Space>
            </div>

            {selectedOrder.note && (
              <>
                <Divider>Ghi chú</Divider>
                <Text type="secondary">{selectedOrder.note}</Text>
              </>
            )}
          </>
        )}
      </Modal>

      <style>{`
        .new-order-row {
          background-color: #e6f7ff !important;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.8; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Orders;
