import React, { useEffect, useState, useCallback } from 'react';
import {
  Table,
  Card,
  Tag,
  Space,
  Button,
  Input,
  Select,
  DatePicker,
  Row,
  Col,
  Typography,
  Modal,
  Descriptions,
  List,
  message,
  Dropdown,
  Badge,
  Tabs,
} from 'antd';
import {
  SearchOutlined,
  ReloadOutlined,
  PrinterOutlined,
  CheckOutlined,
  CloseOutlined,
  EyeOutlined,
  MoreOutlined,
  FileTextOutlined,
  TagsOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import { orderApi } from '../services/api';
import { Order, Platform, OrderStatus, OrderType, OrderFilter } from '../types';
import {
  getPlatformColor,
  getPlatformName,
  getStatusColor,
  getStatusName,
  getOrderTypeName,
  formatCurrency,
  formatDateTime,
} from '../services/mockData';
import { useStore } from '../stores/useStore';

const { Title } = Typography;
const { RangePicker } = DatePicker;
const { TabPane } = Tabs;

const Orders: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('all');

  const { selectedBranch, orderFilter, setOrderFilter } = useStore();

  const loadOrders = useCallback(async () => {
    setLoading(true);
    try {
      const filter: OrderFilter = {
        ...orderFilter,
        branchId: selectedBranch?.id,
      };

      // Apply tab filter
      if (activeTab !== 'all') {
        filter.status = activeTab as OrderStatus;
      }

      const response = await orderApi.getAll(filter);
      setOrders(response.items);
      setTotal(response.total);
    } finally {
      setLoading(false);
    }
  }, [selectedBranch, orderFilter, activeTab]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  // Auto refresh every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      loadOrders();
    }, 10000);
    return () => clearInterval(interval);
  }, [loadOrders]);

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    try {
      await orderApi.updateStatus(orderId, newStatus);
      message.success('Cập nhật trạng thái thành công');
      loadOrders();
    } catch {
      message.error('Cập nhật trạng thái thất bại');
    }
  };

  const handlePrint = async (orderId: string, type: 'bill' | 'items' | 'labels') => {
    try {
      await orderApi.printOrder(orderId, type);
      message.success('Đã in thành công');
      loadOrders();
    } catch {
      message.error('In thất bại');
    }
  };

  const columns = [
    {
      title: 'Mã đơn',
      dataIndex: 'externalOrderId',
      key: 'externalOrderId',
      width: 180,
      render: (text: string, record: Order) => (
        <Space direction="vertical" size={0}>
          <span style={{ fontFamily: 'monospace', fontSize: 12 }}>{text}</span>
          {record.orderType === OrderType.PRE_ORDER && (
            <Tag color="purple" style={{ fontSize: 10 }}>
              Đặt trước
            </Tag>
          )}
        </Space>
      ),
    },
    {
      title: 'Nền tảng',
      dataIndex: 'platform',
      key: 'platform',
      width: 120,
      render: (platform: Platform) => (
        <Tag color={getPlatformColor(platform)}>{getPlatformName(platform)}</Tag>
      ),
    },
    {
      title: 'Khách hàng',
      key: 'customer',
      width: 200,
      render: (_: unknown, record: Order) => (
        <Space direction="vertical" size={0}>
          <strong>{record.customerName}</strong>
          <span style={{ fontSize: 12, color: '#666' }}>{record.customerPhone}</span>
        </Space>
      ),
    },
    {
      title: 'Món',
      key: 'items',
      width: 250,
      render: (_: unknown, record: Order) => (
        <Space direction="vertical" size={0}>
          {record.items.slice(0, 2).map((item, index) => (
            <span key={index} style={{ fontSize: 12 }}>
              {item.quantity}x {item.itemName}
            </span>
          ))}
          {record.items.length > 2 && (
            <span style={{ fontSize: 11, color: '#999' }}>
              +{record.items.length - 2} món khác
            </span>
          )}
        </Space>
      ),
    },
    {
      title: 'Tổng tiền',
      dataIndex: 'total',
      key: 'total',
      width: 120,
      render: (total: number) => (
        <strong style={{ color: '#1890ff' }}>{formatCurrency(total)}</strong>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: OrderStatus) => (
        <Tag color={getStatusColor(status)}>{getStatusName(status)}</Tag>
      ),
    },
    {
      title: 'In',
      key: 'print',
      width: 100,
      render: (_: unknown, record: Order) => (
        <Space size={4}>
          <Badge dot={!record.printStatus.billPrinted} offset={[-2, 2]}>
            <Button
              size="small"
              type={record.printStatus.billPrinted ? 'default' : 'primary'}
              icon={<FileTextOutlined />}
              onClick={() => handlePrint(record.id, 'bill')}
              title="In bill"
            />
          </Badge>
          <Badge dot={!record.printStatus.itemsPrinted} offset={[-2, 2]}>
            <Button
              size="small"
              type={record.printStatus.itemsPrinted ? 'default' : 'primary'}
              icon={<UnorderedListOutlined />}
              onClick={() => handlePrint(record.id, 'items')}
              title="In món"
            />
          </Badge>
          <Badge dot={!record.printStatus.labelsPrinted} offset={[-2, 2]}>
            <Button
              size="small"
              type={record.printStatus.labelsPrinted ? 'default' : 'primary'}
              icon={<TagsOutlined />}
              onClick={() => handlePrint(record.id, 'labels')}
              title="In tem"
            />
          </Badge>
        </Space>
      ),
    },
    {
      title: 'Thời gian',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 150,
      render: (time: string) => (
        <span style={{ fontSize: 12 }}>{formatDateTime(time)}</span>
      ),
    },
    {
      title: '',
      key: 'actions',
      width: 120,
      render: (_: unknown, record: Order) => {
        const actionItems = [];

        if (record.status === OrderStatus.NEW) {
          actionItems.push({
            key: 'confirm',
            icon: <CheckOutlined />,
            label: 'Xác nhận',
            onClick: () => handleStatusChange(record.id, OrderStatus.CONFIRMED),
          });
          actionItems.push({
            key: 'cancel',
            icon: <CloseOutlined />,
            label: 'Huỷ đơn',
            danger: true,
            onClick: () => handleStatusChange(record.id, OrderStatus.CANCELLED),
          });
        }

        if (record.status === OrderStatus.CONFIRMED) {
          actionItems.push({
            key: 'complete',
            icon: <CheckOutlined />,
            label: 'Hoàn tất',
            onClick: () => handleStatusChange(record.id, OrderStatus.COMPLETED),
          });
          actionItems.push({
            key: 'cancel',
            icon: <CloseOutlined />,
            label: 'Huỷ đơn',
            danger: true,
            onClick: () => handleStatusChange(record.id, OrderStatus.CANCELLED),
          });
        }

        actionItems.push({
          key: 'detail',
          icon: <EyeOutlined />,
          label: 'Chi tiết',
          onClick: () => {
            setSelectedOrder(record);
            setDetailModalVisible(true);
          },
        });

        return (
          <Space>
            {record.status === OrderStatus.NEW && (
              <Button
                type="primary"
                size="small"
                icon={<CheckOutlined />}
                onClick={() => handleStatusChange(record.id, OrderStatus.CONFIRMED)}
              >
                Xác nhận
              </Button>
            )}
            <Dropdown
              menu={{ items: actionItems }}
              trigger={['click']}
            >
              <Button size="small" icon={<MoreOutlined />} />
            </Dropdown>
          </Space>
        );
      },
    },
  ];

  const getTabCount = (status?: OrderStatus) => {
    // In real implementation, this would be from API
    if (!status) return total;
    return orders.filter((o) => o.status === status).length;
  };

  return (
    <div>
      <Title level={4} style={{ marginBottom: 24 }}>
        Quản lý đơn hàng
      </Title>

      {/* Filters */}
      <Card style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={6}>
            <Input
              placeholder="Tìm kiếm đơn hàng..."
              prefix={<SearchOutlined />}
              value={orderFilter.search}
              onChange={(e) => setOrderFilter({ search: e.target.value })}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Select
              placeholder="Nền tảng"
              style={{ width: '100%' }}
              value={orderFilter.platform}
              onChange={(value) => setOrderFilter({ platform: value })}
              allowClear
              options={[
                { value: Platform.GRABFOOD, label: 'GrabFood' },
                { value: Platform.SHOPEEFOOD, label: 'ShopeeFood' },
                { value: Platform.BEFOOD, label: 'BeFood' },
              ]}
            />
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Select
              placeholder="Loại đơn"
              style={{ width: '100%' }}
              value={orderFilter.orderType}
              onChange={(value) => setOrderFilter({ orderType: value })}
              allowClear
              options={[
                { value: OrderType.NORMAL, label: 'Đơn thường' },
                { value: OrderType.PRE_ORDER, label: 'Đặt trước' },
              ]}
            />
          </Col>
          <Col xs={24} sm={12} md={6}>
            <RangePicker style={{ width: '100%' }} placeholder={['Từ ngày', 'Đến ngày']} />
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Space>
              <Button icon={<ReloadOutlined />} onClick={loadOrders}>
                Làm mới
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Order Tabs */}
      <Card>
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          <TabPane tab={`Tất cả (${total})`} key="all" />
          <TabPane
            tab={
              <Badge count={getTabCount(OrderStatus.NEW)} offset={[10, 0]}>
                <span>Đơn mới</span>
              </Badge>
            }
            key={OrderStatus.NEW}
          />
          <TabPane tab="Đã xác nhận" key={OrderStatus.CONFIRMED} />
          <TabPane tab="Hoàn tất" key={OrderStatus.COMPLETED} />
          <TabPane tab="Đã huỷ" key={OrderStatus.CANCELLED} />
        </Tabs>

        <Table
          columns={columns}
          dataSource={orders}
          rowKey="id"
          loading={loading}
          pagination={{
            current: orderFilter.page,
            pageSize: orderFilter.pageSize,
            total,
            showSizeChanger: true,
            showTotal: (t) => `Tổng ${t} đơn hàng`,
            onChange: (page, pageSize) => setOrderFilter({ page, pageSize }),
          }}
          scroll={{ x: 1300 }}
          rowClassName={(record) =>
            record.status === OrderStatus.NEW ? 'new-order-row' : ''
          }
        />
      </Card>

      {/* Order Detail Modal */}
      <Modal
        title={`Chi tiết đơn hàng - ${selectedOrder?.externalOrderId}`}
        open={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        width={700}
        footer={[
          <Button key="close" onClick={() => setDetailModalVisible(false)}>
            Đóng
          </Button>,
          selectedOrder?.status === OrderStatus.NEW && (
            <Button
              key="confirm"
              type="primary"
              icon={<CheckOutlined />}
              onClick={() => {
                handleStatusChange(selectedOrder.id, OrderStatus.CONFIRMED);
                setDetailModalVisible(false);
              }}
            >
              Xác nhận đơn
            </Button>
          ),
        ]}
      >
        {selectedOrder && (
          <>
            <Descriptions column={2} bordered size="small">
              <Descriptions.Item label="Nền tảng">
                <Tag color={getPlatformColor(selectedOrder.platform)}>
                  {getPlatformName(selectedOrder.platform)}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Trạng thái">
                <Tag color={getStatusColor(selectedOrder.status)}>
                  {getStatusName(selectedOrder.status)}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Loại đơn">
                {getOrderTypeName(selectedOrder.orderType)}
              </Descriptions.Item>
              <Descriptions.Item label="Thời gian đặt">
                {formatDateTime(selectedOrder.createdAt)}
              </Descriptions.Item>
              <Descriptions.Item label="Khách hàng" span={2}>
                <strong>{selectedOrder.customerName}</strong> - {selectedOrder.customerPhone}
              </Descriptions.Item>
              <Descriptions.Item label="Địa chỉ" span={2}>
                {selectedOrder.customerAddress}
              </Descriptions.Item>
              {selectedOrder.note && (
                <Descriptions.Item label="Ghi chú" span={2}>
                  <span style={{ color: '#ff4d4f' }}>{selectedOrder.note}</span>
                </Descriptions.Item>
              )}
              {selectedOrder.scheduledTime && (
                <Descriptions.Item label="Thời gian giao" span={2}>
                  <Tag color="purple">{formatDateTime(selectedOrder.scheduledTime)}</Tag>
                </Descriptions.Item>
              )}
            </Descriptions>

            <Title level={5} style={{ marginTop: 16, marginBottom: 8 }}>
              Chi tiết món
            </Title>
            <List
              size="small"
              bordered
              dataSource={selectedOrder.items}
              renderItem={(item) => (
                <List.Item>
                  <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                    <Space direction="vertical" size={0}>
                      <strong>
                        {item.quantity}x {item.itemName}
                      </strong>
                      {item.options.length > 0 && (
                        <span style={{ fontSize: 12, color: '#666' }}>
                          {item.options.map((o) => `${o.name}: ${o.value}`).join(', ')}
                        </span>
                      )}
                      {item.note && (
                        <span style={{ fontSize: 12, color: '#ff4d4f' }}>
                          Ghi chú: {item.note}
                        </span>
                      )}
                    </Space>
                    <strong>{formatCurrency(item.totalPrice)}</strong>
                  </Space>
                </List.Item>
              )}
            />

            <Descriptions
              column={1}
              bordered
              size="small"
              style={{ marginTop: 16 }}
            >
              <Descriptions.Item label="Tạm tính">
                {formatCurrency(selectedOrder.subtotal)}
              </Descriptions.Item>
              {selectedOrder.discount > 0 && (
                <Descriptions.Item label="Giảm giá">
                  -{formatCurrency(selectedOrder.discount)}
                </Descriptions.Item>
              )}
              <Descriptions.Item label="Phí giao hàng">
                {formatCurrency(selectedOrder.deliveryFee)}
              </Descriptions.Item>
              <Descriptions.Item label="Tổng cộng">
                <strong style={{ fontSize: 16, color: '#1890ff' }}>
                  {formatCurrency(selectedOrder.total)}
                </strong>
              </Descriptions.Item>
            </Descriptions>

            <Space style={{ marginTop: 16 }}>
              <Button
                icon={<PrinterOutlined />}
                onClick={() => handlePrint(selectedOrder.id, 'bill')}
              >
                In Bill
              </Button>
              <Button
                icon={<UnorderedListOutlined />}
                onClick={() => handlePrint(selectedOrder.id, 'items')}
              >
                In Món
              </Button>
              <Button
                icon={<TagsOutlined />}
                onClick={() => handlePrint(selectedOrder.id, 'labels')}
              >
                In Tem
              </Button>
            </Space>
          </>
        )}
      </Modal>

      <style>{`
        .new-order-row {
          background-color: #e6f7ff !important;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { background-color: #e6f7ff; }
          50% { background-color: #bae7ff; }
        }
      `}</style>
    </div>
  );
};

export default Orders;
