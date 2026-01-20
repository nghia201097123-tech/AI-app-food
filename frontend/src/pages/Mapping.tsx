import React, { useEffect, useState } from 'react';
import {
  Table,
  Card,
  Tag,
  Space,
  Button,
  Modal,
  Form,
  Input,
  Select,
  InputNumber,
  message,
  Typography,
  Popconfirm,
  Row,
  Col,
  Empty,
  Alert,
  Tabs,
  Badge,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SwapOutlined,
  LinkOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import {
  menuMappingApi,
  menuItemApi,
  foodAppAccountApi,
} from '../services/api';
import { MenuMapping, MenuItem, FoodAppAccount, Platform } from '../types';
import { getPlatformColor, getPlatformName, formatCurrency } from '../services/mockData';
import { useStore } from '../stores/useStore';

const { Title, Text } = Typography;
const { TabPane } = Tabs;

const Mapping: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [mappings, setMappings] = useState<MenuMapping[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [accounts, setAccounts] = useState<FoodAppAccount[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingMapping, setEditingMapping] = useState<MenuMapping | null>(null);
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null);

  const [form] = Form.useForm();
  const { selectedBranch } = useStore();

  useEffect(() => {
    loadData();
  }, [selectedBranch]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [mappingsData, menuItemsData, accountsData] = await Promise.all([
        menuMappingApi.getAll(),
        menuItemApi.getAll(selectedBranch?.id),
        foodAppAccountApi.getAll(selectedBranch?.id),
      ]);
      setMappings(mappingsData);
      setMenuItems(menuItemsData);
      setAccounts(accountsData);

      if (accountsData.length > 0 && !selectedAccount) {
        setSelectedAccount(accountsData[0].id);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (values: {
    menuItemId: string;
    foodAppAccountId: string;
    externalItemId: string;
    externalItemName: string;
    ratio: number;
  }) => {
    try {
      if (editingMapping) {
        await menuMappingApi.update(editingMapping.id, values);
        message.success('Cập nhật mapping thành công');
      } else {
        await menuMappingApi.create(values);
        message.success('Thêm mapping thành công');
      }
      setModalVisible(false);
      form.resetFields();
      setEditingMapping(null);
      loadData();
    } catch {
      message.error('Có lỗi xảy ra');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await menuMappingApi.delete(id);
      message.success('Xoá mapping thành công');
      loadData();
    } catch {
      message.error('Xoá thất bại');
    }
  };

  const openEditModal = (mapping: MenuMapping) => {
    setEditingMapping(mapping);
    form.setFieldsValue({
      menuItemId: mapping.menuItemId,
      foodAppAccountId: mapping.foodAppAccountId,
      externalItemId: mapping.externalItemId,
      externalItemName: mapping.externalItemName,
      ratio: mapping.ratio,
    });
    setModalVisible(true);
  };

  const getFilteredMappings = () => {
    if (!selectedAccount) return [];
    return mappings.filter((m) => m.foodAppAccountId === selectedAccount);
  };

  const getUnmappedItems = () => {
    const mappedItemIds = getFilteredMappings().map((m) => m.menuItemId);
    return menuItems.filter((item) => !mappedItemIds.includes(item.id));
  };

  const columns = [
    {
      title: 'Món nhà hàng',
      key: 'menuItem',
      width: 250,
      render: (_: unknown, record: MenuMapping) => (
        <Space direction="vertical" size={0}>
          <strong>{record.menuItem?.name}</strong>
          <Space size={4}>
            <Tag color="blue">{record.menuItem?.sku}</Tag>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {formatCurrency(record.menuItem?.price || 0)}
            </Text>
          </Space>
        </Space>
      ),
    },
    {
      title: '',
      width: 60,
      render: () => (
        <SwapOutlined style={{ fontSize: 20, color: '#1890ff' }} />
      ),
    },
    {
      title: 'Món App Food',
      key: 'external',
      width: 300,
      render: (_: unknown, record: MenuMapping) => (
        <Space direction="vertical" size={0}>
          <strong>{record.externalItemName}</strong>
          <Text type="secondary" style={{ fontSize: 12 }}>
            ID: {record.externalItemId}
          </Text>
        </Space>
      ),
    },
    {
      title: 'Tỷ lệ quy đổi',
      dataIndex: 'ratio',
      key: 'ratio',
      width: 120,
      render: (ratio: number) => (
        <Tag color={ratio === 1 ? 'green' : 'orange'}>1:{ratio}</Tag>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'isActive',
      key: 'isActive',
      width: 100,
      render: (isActive: boolean) => (
        <Tag color={isActive ? 'green' : 'default'}>
          {isActive ? 'Hoạt động' : 'Tạm ngưng'}
        </Tag>
      ),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 120,
      render: (_: unknown, record: MenuMapping) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            size="small"
            onClick={() => openEditModal(record)}
          />
          <Popconfirm
            title="Xác nhận xoá mapping này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Xoá"
            cancelText="Huỷ"
          >
            <Button icon={<DeleteOutlined />} size="small" danger />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const unmappedItems = getUnmappedItems();
  const currentAccount = accounts.find((a) => a.id === selectedAccount);

  return (
    <div>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={4} style={{ margin: 0 }}>
            Mapping món ăn
          </Title>
          <Text type="secondary">
            Liên kết món ăn giữa nhà hàng và các app food để tự động trừ định lượng
          </Text>
        </Col>
        <Col>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingMapping(null);
              form.resetFields();
              if (selectedAccount) {
                form.setFieldsValue({ foodAppAccountId: selectedAccount });
              }
              setModalVisible(true);
            }}
            disabled={accounts.length === 0}
          >
            Thêm mapping
          </Button>
        </Col>
      </Row>

      {accounts.length === 0 ? (
        <Card>
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={
              <span>
                Chưa có tài khoản app food nào.
                <br />
                Vui lòng liên kết tài khoản trước.
              </span>
            }
          >
            <Button type="primary" href="/accounts">
              Đi đến liên kết tài khoản
            </Button>
          </Empty>
        </Card>
      ) : (
        <>
          {/* Account Tabs */}
          <Card style={{ marginBottom: 16 }}>
            <Tabs
              activeKey={selectedAccount || undefined}
              onChange={setSelectedAccount}
              type="card"
            >
              {accounts.map((account) => {
                const accountMappings = mappings.filter(
                  (m) => m.foodAppAccountId === account.id
                );
                return (
                  <TabPane
                    key={account.id}
                    tab={
                      <Space>
                        <Tag color={getPlatformColor(account.platform)}>
                          {getPlatformName(account.platform)}
                        </Tag>
                        <span>{account.storeName}</span>
                        <Badge
                          count={accountMappings.length}
                          style={{ backgroundColor: '#52c41a' }}
                        />
                      </Space>
                    }
                  />
                );
              })}
            </Tabs>
          </Card>

          {/* Unmapped Items Warning */}
          {unmappedItems.length > 0 && (
            <Alert
              message={
                <Space>
                  <WarningOutlined />
                  <span>
                    Có <strong>{unmappedItems.length}</strong> món chưa được
                    mapping với tài khoản này
                  </span>
                </Space>
              }
              description={
                <Space wrap style={{ marginTop: 8 }}>
                  {unmappedItems.slice(0, 5).map((item) => (
                    <Tag key={item.id}>{item.name}</Tag>
                  ))}
                  {unmappedItems.length > 5 && (
                    <Tag>+{unmappedItems.length - 5} món khác</Tag>
                  )}
                </Space>
              }
              type="warning"
              showIcon={false}
              style={{ marginBottom: 16 }}
            />
          )}

          {/* Mapping Table */}
          <Card
            title={
              currentAccount && (
                <Space>
                  <LinkOutlined />
                  <span>Mapping cho: </span>
                  <Tag color={getPlatformColor(currentAccount.platform)}>
                    {getPlatformName(currentAccount.platform)}
                  </Tag>
                  <span>{currentAccount.storeName}</span>
                </Space>
              )
            }
          >
            <Table
              columns={columns}
              dataSource={getFilteredMappings()}
              rowKey="id"
              loading={loading}
              pagination={{
                pageSize: 10,
                showTotal: (total) => `Tổng ${total} mapping`,
              }}
              locale={{
                emptyText: (
                  <Empty
                    description="Chưa có mapping nào cho tài khoản này"
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                  />
                ),
              }}
            />
          </Card>
        </>
      )}

      {/* Modal */}
      <Modal
        title={editingMapping ? 'Chỉnh sửa mapping' : 'Thêm mapping mới'}
        open={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
          setEditingMapping(null);
        }}
        footer={null}
        width={600}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="menuItemId"
                label="Món nhà hàng"
                rules={[{ required: true, message: 'Vui lòng chọn món' }]}
              >
                <Select
                  placeholder="Chọn món nhà hàng"
                  showSearch
                  optionFilterProp="children"
                  options={menuItems.map((item) => ({
                    value: item.id,
                    label: `${item.name} (${item.sku})`,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="foodAppAccountId"
                label="Tài khoản App Food"
                rules={[{ required: true, message: 'Vui lòng chọn tài khoản' }]}
              >
                <Select
                  placeholder="Chọn tài khoản"
                  options={accounts.map((acc) => ({
                    value: acc.id,
                    label: `${getPlatformName(acc.platform)} - ${acc.storeName}`,
                  }))}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="externalItemId"
                label="ID món trên App Food"
                rules={[{ required: true, message: 'Vui lòng nhập ID' }]}
              >
                <Input placeholder="Nhập ID món trên app food" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="externalItemName"
                label="Tên món trên App Food"
                rules={[{ required: true, message: 'Vui lòng nhập tên món' }]}
              >
                <Input placeholder="Nhập tên món trên app food" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="ratio"
            label="Tỷ lệ quy đổi"
            rules={[{ required: true, message: 'Vui lòng nhập tỷ lệ' }]}
            tooltip="Tỷ lệ quy đổi khi trừ định lượng. VD: 1 = 1:1, 2 = 1 món app food = 2 món nhà hàng"
            initialValue={1}
          >
            <InputNumber min={0.1} max={10} step={0.1} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button
                onClick={() => {
                  setModalVisible(false);
                  form.resetFields();
                  setEditingMapping(null);
                }}
              >
                Huỷ
              </Button>
              <Button type="primary" htmlType="submit">
                {editingMapping ? 'Cập nhật' : 'Thêm mới'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Mapping;
