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
  Switch,
  message,
  Typography,
  Popconfirm,
  Row,
  Col,
  Statistic,
  Tooltip,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SyncOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  LinkOutlined,
  DisconnectOutlined,
} from '@ant-design/icons';
import { foodAppAccountApi, branchApi } from '../services/api';
import { FoodAppAccount, Platform, Branch, FoodAppAccountFormData } from '../types';
import { getPlatformColor, getPlatformName, formatDateTime } from '../services/mockData';
import { useStore } from '../stores/useStore';

const { Title } = Typography;

const Accounts: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [accounts, setAccounts] = useState<FoodAppAccount[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingAccount, setEditingAccount] = useState<FoodAppAccount | null>(null);
  const [syncing, setSyncing] = useState<string | null>(null);

  const [form] = Form.useForm();
  const { selectedBranch } = useStore();

  useEffect(() => {
    loadData();
  }, [selectedBranch]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [accountsData, branchesData] = await Promise.all([
        foodAppAccountApi.getAll(selectedBranch?.id),
        branchApi.getAll(),
      ]);
      setAccounts(accountsData);
      setBranches(branchesData);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (values: FoodAppAccountFormData) => {
    try {
      if (editingAccount) {
        await foodAppAccountApi.update(editingAccount.id, values);
        message.success('Cập nhật tài khoản thành công');
      } else {
        await foodAppAccountApi.create(values);
        message.success('Thêm tài khoản thành công');
      }
      setModalVisible(false);
      form.resetFields();
      setEditingAccount(null);
      loadData();
    } catch {
      message.error('Có lỗi xảy ra');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await foodAppAccountApi.delete(id);
      message.success('Xoá tài khoản thành công');
      loadData();
    } catch {
      message.error('Xoá thất bại');
    }
  };

  const handleToggleActive = async (id: string) => {
    try {
      await foodAppAccountApi.toggleActive(id);
      message.success('Cập nhật trạng thái thành công');
      loadData();
    } catch {
      message.error('Cập nhật thất bại');
    }
  };

  const handleSync = async (id: string) => {
    setSyncing(id);
    try {
      await foodAppAccountApi.syncNow(id);
      message.success('Đồng bộ thành công');
      loadData();
    } catch {
      message.error('Đồng bộ thất bại');
    } finally {
      setSyncing(null);
    }
  };

  const openEditModal = (account: FoodAppAccount) => {
    setEditingAccount(account);
    form.setFieldsValue({
      branchId: account.branchId,
      platform: account.platform,
      username: account.username,
    });
    setModalVisible(true);
  };

  const columns = [
    {
      title: 'Nền tảng',
      dataIndex: 'platform',
      key: 'platform',
      width: 150,
      render: (platform: Platform) => (
        <Space>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: getPlatformColor(platform),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 'bold',
            }}
          >
            {platform === Platform.GRABFOOD && 'G'}
            {platform === Platform.SHOPEEFOOD && 'S'}
            {platform === Platform.BEFOOD && 'B'}
          </div>
          <span>{getPlatformName(platform)}</span>
        </Space>
      ),
    },
    {
      title: 'Tài khoản',
      key: 'account',
      render: (_: unknown, record: FoodAppAccount) => (
        <Space direction="vertical" size={0}>
          <strong>{record.username}</strong>
          <span style={{ fontSize: 12, color: '#666' }}>
            Store ID: {record.storeId}
          </span>
        </Space>
      ),
    },
    {
      title: 'Tên cửa hàng',
      dataIndex: 'storeName',
      key: 'storeName',
    },
    {
      title: 'Chi nhánh',
      key: 'branch',
      render: (_: unknown, record: FoodAppAccount) => {
        const branch = branches.find((b) => b.id === record.branchId);
        return branch?.name || '-';
      },
    },
    {
      title: 'Trạng thái',
      dataIndex: 'isActive',
      key: 'isActive',
      width: 120,
      render: (isActive: boolean, record: FoodAppAccount) => (
        <Switch
          checked={isActive}
          onChange={() => handleToggleActive(record.id)}
          checkedChildren={<CheckCircleOutlined />}
          unCheckedChildren={<CloseCircleOutlined />}
        />
      ),
    },
    {
      title: 'Đồng bộ lần cuối',
      dataIndex: 'lastSyncAt',
      key: 'lastSyncAt',
      width: 180,
      render: (time: string | null, record: FoodAppAccount) => (
        <Space direction="vertical" size={0}>
          {time ? (
            <>
              <span style={{ fontSize: 12 }}>{formatDateTime(time)}</span>
              <Tag color="green" style={{ fontSize: 10 }}>
                Đã kết nối
              </Tag>
            </>
          ) : (
            <Tag color="orange">Chưa đồng bộ</Tag>
          )}
        </Space>
      ),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 200,
      render: (_: unknown, record: FoodAppAccount) => (
        <Space>
          <Tooltip title="Đồng bộ ngay">
            <Button
              icon={<SyncOutlined spin={syncing === record.id} />}
              onClick={() => handleSync(record.id)}
              disabled={!record.isActive || syncing === record.id}
            />
          </Tooltip>
          <Tooltip title="Chỉnh sửa">
            <Button icon={<EditOutlined />} onClick={() => openEditModal(record)} />
          </Tooltip>
          <Popconfirm
            title="Xác nhận xoá tài khoản này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Xoá"
            cancelText="Huỷ"
          >
            <Tooltip title="Xoá">
              <Button icon={<DeleteOutlined />} danger />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const activeCount = accounts.filter((a) => a.isActive).length;
  const inactiveCount = accounts.filter((a) => !a.isActive).length;

  const platformStats = [
    {
      platform: Platform.GRABFOOD,
      count: accounts.filter((a) => a.platform === Platform.GRABFOOD).length,
    },
    {
      platform: Platform.SHOPEEFOOD,
      count: accounts.filter((a) => a.platform === Platform.SHOPEEFOOD).length,
    },
    {
      platform: Platform.BEFOOD,
      count: accounts.filter((a) => a.platform === Platform.BEFOOD).length,
    },
  ];

  return (
    <div>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={4} style={{ margin: 0 }}>
            Liên kết tài khoản App Food
          </Title>
        </Col>
        <Col>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingAccount(null);
              form.resetFields();
              setModalVisible(true);
            }}
          >
            Thêm tài khoản
          </Button>
        </Col>
      </Row>

      {/* Stats */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic
              title="Tổng tài khoản"
              value={accounts.length}
              prefix={<LinkOutlined />}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic
              title="Đang hoạt động"
              value={activeCount}
              valueStyle={{ color: '#52c41a' }}
              prefix={<CheckCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic
              title="Tạm ngưng"
              value={inactiveCount}
              valueStyle={{ color: '#ff4d4f' }}
              prefix={<DisconnectOutlined />}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Space>
              {platformStats.map((stat) => (
                <Tag
                  key={stat.platform}
                  color={getPlatformColor(stat.platform)}
                  style={{ padding: '4px 8px' }}
                >
                  {getPlatformName(stat.platform)}: {stat.count}
                </Tag>
              ))}
            </Space>
          </Card>
        </Col>
      </Row>

      {/* Table */}
      <Card>
        <Table
          columns={columns}
          dataSource={accounts}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            showTotal: (total) => `Tổng ${total} tài khoản`,
          }}
        />
      </Card>

      {/* Modal */}
      <Modal
        title={editingAccount ? 'Chỉnh sửa tài khoản' : 'Thêm tài khoản mới'}
        open={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
          setEditingAccount(null);
        }}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="branchId"
            label="Chi nhánh"
            rules={[{ required: true, message: 'Vui lòng chọn chi nhánh' }]}
          >
            <Select
              placeholder="Chọn chi nhánh"
              options={branches.map((b) => ({
                value: b.id,
                label: b.name,
              }))}
            />
          </Form.Item>

          <Form.Item
            name="platform"
            label="Nền tảng"
            rules={[{ required: true, message: 'Vui lòng chọn nền tảng' }]}
          >
            <Select
              placeholder="Chọn nền tảng"
              options={[
                { value: Platform.GRABFOOD, label: 'GrabFood' },
                { value: Platform.SHOPEEFOOD, label: 'ShopeeFood' },
                { value: Platform.BEFOOD, label: 'BeFood' },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="username"
            label="Tên đăng nhập"
            rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập' }]}
          >
            <Input placeholder="Nhập tên đăng nhập" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Mật khẩu"
            rules={[
              { required: !editingAccount, message: 'Vui lòng nhập mật khẩu' },
            ]}
          >
            <Input.Password
              placeholder={
                editingAccount
                  ? 'Để trống nếu không thay đổi'
                  : 'Nhập mật khẩu'
              }
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button
                onClick={() => {
                  setModalVisible(false);
                  form.resetFields();
                  setEditingAccount(null);
                }}
              >
                Huỷ
              </Button>
              <Button type="primary" htmlType="submit">
                {editingAccount ? 'Cập nhật' : 'Thêm mới'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Accounts;
