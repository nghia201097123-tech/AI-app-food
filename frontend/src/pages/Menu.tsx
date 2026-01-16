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
  InputNumber,
  Select,
  Switch,
  message,
  Row,
  Col,
  Tooltip,
  Empty,
  Badge,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  AppstoreOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import { mockMenuItems, formatCurrency } from '../mock/data';
import { MenuItem } from '../types';

const { Title, Text } = Typography;

const MenuPage: React.FC = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(mockMenuItems);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string | undefined>();
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [form] = Form.useForm();

  const categories = Array.from(new Set(menuItems.map((item) => item.category)));

  const getFilteredItems = () => {
    let filtered = [...menuItems];

    if (searchText) {
      const search = searchText.toLowerCase();
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(search)
      );
    }

    if (categoryFilter) {
      filtered = filtered.filter((item) => item.category === categoryFilter);
    }

    return filtered;
  };

  const handleAddNew = () => {
    setEditingItem(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (record: MenuItem) => {
    setEditingItem(record);
    form.setFieldsValue(record);
    setIsModalVisible(true);
  };

  const handleDelete = (record: MenuItem) => {
    Modal.confirm({
      title: 'Xác nhận xoá',
      content: `Bạn có chắc muốn xoá món "${record.name}"?`,
      okText: 'Xoá',
      okType: 'danger',
      cancelText: 'Huỷ',
      onOk: () => {
        setMenuItems(menuItems.filter((m) => m.id !== record.id));
        message.success('Đã xoá món thành công');
      },
    });
  };

  const handleToggleActive = (record: MenuItem, checked: boolean) => {
    setMenuItems(
      menuItems.map((m) => (m.id === record.id ? { ...m, isActive: checked } : m))
    );
    message.success(checked ? 'Đã bật bán món' : 'Đã tạm ngừng bán món');
  };

  const handleSave = (values: any) => {
    if (editingItem) {
      setMenuItems(
        menuItems.map((m) => (m.id === editingItem.id ? { ...m, ...values } : m))
      );
      message.success('Cập nhật món thành công');
    } else {
      const newItem: MenuItem = {
        id: `item-${Date.now()}`,
        branchId: 'branch-1',
        ...values,
        isActive: true,
      };
      setMenuItems([...menuItems, newItem]);
      message.success('Thêm món mới thành công');
    }
    setIsModalVisible(false);
  };

  const columns = [
    {
      title: 'Tên món',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: MenuItem) => (
        <Space>
          <Text strong>{name}</Text>
          {!record.isActive && <Tag color="red">Ngừng bán</Tag>}
        </Space>
      ),
    },
    {
      title: 'Danh mục',
      dataIndex: 'category',
      key: 'category',
      width: 120,
      render: (category: string) => <Tag color="blue">{category}</Tag>,
    },
    {
      title: 'Giá bán',
      dataIndex: 'price',
      key: 'price',
      width: 120,
      render: (price: number) => <Text strong>{formatCurrency(price)}</Text>,
    },
    {
      title: 'Tồn kho',
      key: 'stock',
      width: 120,
      render: (_: any, record: MenuItem) => (
        <Space>
          <Badge
            status={record.stock > 20 ? 'success' : record.stock > 5 ? 'warning' : 'error'}
          />
          <Text>
            {record.stock} {record.unit}
          </Text>
        </Space>
      ),
    },
    {
      title: 'Trạng thái',
      key: 'status',
      width: 100,
      render: (_: any, record: MenuItem) => (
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
      render: (_: any, record: MenuItem) => (
        <Space>
          <Tooltip title="Sửa">
            <Button size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)} />
          </Tooltip>
          <Tooltip title="Xoá">
            <Button
              size="small"
              danger
              icon={<DeleteOutlined />}
              onClick={() => handleDelete(record)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}
      >
        <div>
          <Title level={4} style={{ margin: 0 }}>
            Quản lý Menu
          </Title>
          <Text type="secondary">Quản lý danh sách món ăn của nhà hàng</Text>
        </div>
        <Space>
          <Button.Group>
            <Tooltip title="Xem dạng bảng">
              <Button
                icon={<UnorderedListOutlined />}
                type={viewMode === 'table' ? 'primary' : 'default'}
                onClick={() => setViewMode('table')}
              />
            </Tooltip>
            <Tooltip title="Xem dạng lưới">
              <Button
                icon={<AppstoreOutlined />}
                type={viewMode === 'grid' ? 'primary' : 'default'}
                onClick={() => setViewMode('grid')}
              />
            </Tooltip>
          </Button.Group>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAddNew}>
            Thêm món
          </Button>
        </Space>
      </div>

      {/* Summary Cards */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Text type="secondary">Tổng món</Text>
            <Title level={4} style={{ margin: 0 }}>
              {menuItems.length}
            </Title>
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Text type="secondary">Đang bán</Text>
            <Title level={4} style={{ margin: 0, color: '#52c41a' }}>
              {menuItems.filter((m) => m.isActive).length}
            </Title>
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Text type="secondary">Ngừng bán</Text>
            <Title level={4} style={{ margin: 0, color: '#ff4d4f' }}>
              {menuItems.filter((m) => !m.isActive).length}
            </Title>
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Text type="secondary">Sắp hết</Text>
            <Title level={4} style={{ margin: 0, color: '#faad14' }}>
              {menuItems.filter((m) => m.stock <= 10).length}
            </Title>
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
              placeholder="Lọc theo danh mục"
              style={{ width: '100%' }}
              allowClear
              value={categoryFilter}
              onChange={setCategoryFilter}
              options={categories.map((cat) => ({ value: cat, label: cat }))}
            />
          </Col>
        </Row>

        {viewMode === 'table' ? (
          <Table
            columns={columns}
            dataSource={getFilteredItems()}
            rowKey="id"
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showTotal: (total) => `Tổng ${total} món`,
            }}
            locale={{
              emptyText: (
                <Empty description="Chưa có món nào">
                  <Button type="primary" onClick={handleAddNew}>
                    Thêm món đầu tiên
                  </Button>
                </Empty>
              ),
            }}
          />
        ) : (
          <Row gutter={[16, 16]}>
            {getFilteredItems().map((item) => (
              <Col xs={24} sm={12} md={8} lg={6} key={item.id}>
                <Card
                  size="small"
                  hoverable
                  actions={[
                    <EditOutlined key="edit" onClick={() => handleEdit(item)} />,
                    <DeleteOutlined key="delete" onClick={() => handleDelete(item)} />,
                  ]}
                >
                  <Card.Meta
                    title={
                      <Space>
                        <Text strong>{item.name}</Text>
                        {!item.isActive && <Tag color="red">Ngừng</Tag>}
                      </Space>
                    }
                    description={
                      <Space direction="vertical" size={0}>
                        <Tag color="blue">{item.category}</Tag>
                        <Text strong style={{ color: '#1890ff' }}>
                          {formatCurrency(item.price)}
                        </Text>
                        <Text type="secondary">
                          Tồn: {item.stock} {item.unit}
                        </Text>
                      </Space>
                    }
                  />
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        title={editingItem ? 'Sửa món' : 'Thêm món mới'}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
        width={500}
      >
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item
            name="name"
            label="Tên món"
            rules={[{ required: true, message: 'Vui lòng nhập tên món' }]}
          >
            <Input placeholder="VD: Phở bò tái" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="category"
                label="Danh mục"
                rules={[{ required: true, message: 'Vui lòng chọn danh mục' }]}
              >
                <Select
                  placeholder="Chọn danh mục"
                  showSearch
                  allowClear
                  options={categories.map((cat) => ({ value: cat, label: cat }))}
                  dropdownRender={(menu) => (
                    <>
                      {menu}
                      <Input
                        placeholder="Thêm danh mục mới"
                        style={{ margin: 8 }}
                        onPressEnter={(e) => {
                          const value = e.currentTarget.value;
                          if (value && !categories.includes(value)) {
                            form.setFieldsValue({ category: value });
                          }
                        }}
                      />
                    </>
                  )}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="price"
                label="Giá bán"
                rules={[{ required: true, message: 'Vui lòng nhập giá' }]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  min={0}
                  step={1000}
                  formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={(value) => value?.replace(/,/g, '') as any}
                  addonAfter="đ"
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="stock"
                label="Tồn kho"
                rules={[{ required: true, message: 'Vui lòng nhập tồn kho' }]}
              >
                <InputNumber style={{ width: '100%' }} min={0} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="unit"
                label="Đơn vị"
                rules={[{ required: true, message: 'Vui lòng nhập đơn vị' }]}
              >
                <Input placeholder="VD: tô, phần, ly" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setIsModalVisible(false)}>Huỷ</Button>
              <Button type="primary" htmlType="submit">
                {editingItem ? 'Cập nhật' : 'Thêm món'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default MenuPage;
