import React, { useState } from 'react';
import {
  Card,
  Table,
  Tag,
  Space,
  Button,
  Typography,
  Modal,
  Form,
  Input,
  Select,
  InputNumber,
  Switch,
  message,
  Row,
  Col,
  Tooltip,
  Alert,
  Empty,
  Divider,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  LinkOutlined,
  SwapOutlined,
  SearchOutlined,
  SyncOutlined,
} from '@ant-design/icons';
import {
  mockMenuMappings,
  mockMenuItems,
  getPlatformColor,
  getPlatformName,
  formatCurrency,
} from '../mock/data';
import { MenuMapping, MenuItem, FoodPlatform } from '../types';

const { Title, Text } = Typography;

const MenuMappingPage: React.FC = () => {
  const [mappings, setMappings] = useState<MenuMapping[]>(mockMenuMappings);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingMapping, setEditingMapping] = useState<MenuMapping | null>(null);
  const [searchText, setSearchText] = useState('');
  const [platformFilter, setPlatformFilter] = useState<FoodPlatform | undefined>();
  const [form] = Form.useForm();

  const getFilteredMappings = () => {
    let filtered = [...mappings];

    if (searchText) {
      const search = searchText.toLowerCase();
      filtered = filtered.filter(
        (m) =>
          m.platformItemName.toLowerCase().includes(search) ||
          m.menuItem?.name.toLowerCase().includes(search)
      );
    }

    if (platformFilter) {
      filtered = filtered.filter((m) => m.platform === platformFilter);
    }

    return filtered;
  };

  const handleAddNew = () => {
    setEditingMapping(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (record: MenuMapping) => {
    setEditingMapping(record);
    form.setFieldsValue(record);
    setIsModalVisible(true);
  };

  const handleDelete = (record: MenuMapping) => {
    Modal.confirm({
      title: 'Xác nhận xoá',
      content: `Bạn có chắc muốn xoá liên kết "${record.platformItemName}" với "${record.menuItem?.name}"?`,
      okText: 'Xoá',
      okType: 'danger',
      cancelText: 'Huỷ',
      onOk: () => {
        setMappings(mappings.filter((m) => m.id !== record.id));
        message.success('Đã xoá liên kết thành công');
      },
    });
  };

  const handleToggleActive = (record: MenuMapping, checked: boolean) => {
    setMappings(
      mappings.map((m) => (m.id === record.id ? { ...m, isActive: checked } : m))
    );
    message.success(checked ? 'Đã kích hoạt liên kết' : 'Đã tạm dừng liên kết');
  };

  const handleSave = (values: any) => {
    const selectedMenuItem = mockMenuItems.find((m) => m.id === values.menuItemId);

    if (editingMapping) {
      setMappings(
        mappings.map((m) =>
          m.id === editingMapping.id
            ? { ...m, ...values, menuItem: selectedMenuItem }
            : m
        )
      );
      message.success('Cập nhật liên kết thành công');
    } else {
      const newMapping: MenuMapping = {
        id: `map-${Date.now()}`,
        ...values,
        menuItem: selectedMenuItem,
        isActive: true,
      };
      setMappings([...mappings, newMapping]);
      message.success('Thêm liên kết mới thành công');
    }
    setIsModalVisible(false);
  };

  const handleAutoMap = () => {
    message.loading('Đang tự động liên kết món...', 2).then(() => {
      message.success('Đã tự động liên kết 5 món mới');
    });
  };

  const columns = [
    {
      title: 'Nền tảng',
      dataIndex: 'platform',
      key: 'platform',
      width: 130,
      render: (platform: FoodPlatform) => (
        <Tag color={getPlatformColor(platform)}>{getPlatformName(platform)}</Tag>
      ),
    },
    {
      title: 'Món trên nền tảng',
      key: 'platformItem',
      render: (_: any, record: MenuMapping) => (
        <Space direction="vertical" size={0}>
          <Text strong>{record.platformItemName}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            ID: {record.platformItemId}
          </Text>
        </Space>
      ),
    },
    {
      title: '',
      key: 'arrow',
      width: 50,
      render: () => <SwapOutlined style={{ color: '#1890ff', fontSize: 18 }} />,
    },
    {
      title: 'Món trong hệ thống',
      key: 'menuItem',
      render: (_: any, record: MenuMapping) =>
        record.menuItem ? (
          <Space direction="vertical" size={0}>
            <Text strong>{record.menuItem.name}</Text>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {formatCurrency(record.menuItem.price)} | Tồn: {record.menuItem.stock} {record.menuItem.unit}
            </Text>
          </Space>
        ) : (
          <Text type="secondary">Chưa liên kết</Text>
        ),
    },
    {
      title: 'Tỷ lệ quy đổi',
      dataIndex: 'conversionRate',
      key: 'conversionRate',
      width: 120,
      render: (rate: number) => (
        <Tooltip title="1 món trên nền tảng = X món trong hệ thống">
          <Tag color="blue">1 : {rate}</Tag>
        </Tooltip>
      ),
    },
    {
      title: 'Trạng thái',
      key: 'status',
      width: 100,
      render: (_: any, record: MenuMapping) => (
        <Switch
          checked={record.isActive}
          onChange={(checked) => handleToggleActive(record, checked)}
          size="small"
        />
      ),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 120,
      render: (_: any, record: MenuMapping) => (
        <Space>
          <Tooltip title="Sửa">
            <Button size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)} />
          </Tooltip>
          <Tooltip title="Xoá">
            <Button size="small" danger icon={<DeleteOutlined />} onClick={() => handleDelete(record)} />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const unmappedCount = 15; // Mock: số món chưa được liên kết

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <Title level={4} style={{ margin: 0 }}>
            Liên kết món ăn
          </Title>
          <Text type="secondary">
            Liên kết món ăn giữa các nền tảng và hệ thống để quản lý định lượng
          </Text>
        </div>
        <Space>
          <Button icon={<SyncOutlined />} onClick={handleAutoMap}>
            Tự động liên kết
          </Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAddNew}>
            Thêm liên kết
          </Button>
        </Space>
      </div>

      {unmappedCount > 0 && (
        <Alert
          message={`Có ${unmappedCount} món trên các nền tảng chưa được liên kết`}
          description="Các món chưa liên kết sẽ không tự động trừ định lượng khi có đơn hàng."
          type="warning"
          showIcon
          style={{ marginBottom: 16 }}
          action={
            <Button size="small" type="primary">
              Xem danh sách
            </Button>
          }
        />
      )}

      {/* Summary */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={8}>
          <Card size="small">
            <Space>
              <LinkOutlined style={{ fontSize: 24, color: '#1890ff' }} />
              <div>
                <Text type="secondary">Tổng liên kết</Text>
                <Title level={4} style={{ margin: 0 }}>
                  {mappings.length}
                </Title>
              </div>
            </Space>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card size="small">
            <Space>
              <div
                style={{
                  width: 24,
                  height: 24,
                  backgroundColor: getPlatformColor(FoodPlatform.GRABFOOD),
                  borderRadius: 4,
                }}
              />
              <div>
                <Text type="secondary">GrabFood</Text>
                <Title level={4} style={{ margin: 0 }}>
                  {mappings.filter((m) => m.platform === FoodPlatform.GRABFOOD).length}
                </Title>
              </div>
            </Space>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card size="small">
            <Space>
              <div
                style={{
                  width: 24,
                  height: 24,
                  backgroundColor: getPlatformColor(FoodPlatform.SHOPEEFOOD),
                  borderRadius: 4,
                }}
              />
              <div>
                <Text type="secondary">ShopeeFood</Text>
                <Title level={4} style={{ margin: 0 }}>
                  {mappings.filter((m) => m.platform === FoodPlatform.SHOPEEFOOD).length}
                </Title>
              </div>
            </Space>
          </Card>
        </Col>
      </Row>

      <Card>
        {/* Filters */}
        <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
          <Col xs={24} sm={12} md={8}>
            <Input
              placeholder="Tìm tên món..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Select
              placeholder="Lọc theo nền tảng"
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
        </Row>

        <Table
          columns={columns}
          dataSource={getFilteredMappings()}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Tổng ${total} liên kết`,
          }}
          locale={{
            emptyText: (
              <Empty description="Chưa có liên kết món nào">
                <Button type="primary" onClick={handleAddNew}>
                  Thêm liên kết đầu tiên
                </Button>
              </Empty>
            ),
          }}
        />
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        title={editingMapping ? 'Sửa liên kết món' : 'Thêm liên kết món mới'}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
        width={600}
      >
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Divider>Thông tin trên nền tảng</Divider>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="platform"
                label="Nền tảng"
                rules={[{ required: true, message: 'Vui lòng chọn nền tảng' }]}
              >
                <Select placeholder="Chọn nền tảng">
                  <Select.Option value={FoodPlatform.GRABFOOD}>GrabFood</Select.Option>
                  <Select.Option value={FoodPlatform.SHOPEEFOOD}>ShopeeFood</Select.Option>
                  <Select.Option value={FoodPlatform.BEFOOD}>BeFood</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="platformItemId"
                label="ID món trên nền tảng"
                rules={[{ required: true, message: 'Vui lòng nhập ID' }]}
              >
                <Input placeholder="VD: grab-pho-001" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="platformItemName"
            label="Tên món trên nền tảng"
            rules={[{ required: true, message: 'Vui lòng nhập tên món' }]}
          >
            <Input placeholder="VD: Phở bò tái nạm đặc biệt" />
          </Form.Item>

          <Divider>Liên kết với món trong hệ thống</Divider>

          <Form.Item
            name="menuItemId"
            label="Món trong hệ thống"
            rules={[{ required: true, message: 'Vui lòng chọn món' }]}
          >
            <Select
              placeholder="Chọn món trong hệ thống"
              showSearch
              filterOption={(input, option) =>
                (option?.label as string)?.toLowerCase().includes(input.toLowerCase())
              }
              options={mockMenuItems.map((item) => ({
                value: item.id,
                label: `${item.name} - ${formatCurrency(item.price)}`,
              }))}
            />
          </Form.Item>

          <Form.Item
            name="conversionRate"
            label="Tỷ lệ quy đổi"
            initialValue={1}
            rules={[{ required: true, message: 'Vui lòng nhập tỷ lệ' }]}
            extra="1 món trên nền tảng = X món trong hệ thống (dùng để trừ định lượng)"
          >
            <InputNumber min={0.1} max={100} step={0.1} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setIsModalVisible(false)}>Huỷ</Button>
              <Button type="primary" htmlType="submit">
                {editingMapping ? 'Cập nhật' : 'Thêm liên kết'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default MenuMappingPage;
