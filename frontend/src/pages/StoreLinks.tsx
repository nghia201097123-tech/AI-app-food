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
  Switch,
  message,
  Row,
  Col,
  Tooltip,
  Badge,
  Descriptions,
  Divider,
  Alert,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SyncOutlined,
  LinkOutlined,
  DisconnectOutlined,
  SettingOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
} from '@ant-design/icons';
import {
  mockStoreLinks,
  mockBranches,
  getPlatformColor,
  getPlatformName,
  formatDateTime,
  getTimeAgo,
} from '../mock/data';
import { StoreLink, FoodPlatform, Branch } from '../types';

const { Title, Text } = Typography;

const StoreLinks: React.FC = () => {
  const [storeLinks, setStoreLinks] = useState<StoreLink[]>(mockStoreLinks);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isConfigModalVisible, setIsConfigModalVisible] = useState(false);
  const [editingLink, setEditingLink] = useState<StoreLink | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [form] = Form.useForm();
  const [configForm] = Form.useForm();

  const handleAddNew = () => {
    setEditingLink(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (record: StoreLink) => {
    setEditingLink(record);
    form.setFieldsValue({
      ...record,
      password: '********',
    });
    setIsModalVisible(true);
  };

  const handleConfig = (record: StoreLink) => {
    setEditingLink(record);
    configForm.setFieldsValue({
      autoConfirm: record.autoConfirm,
      autoPrintBill: record.autoPrintBill,
      autoPrintItem: record.autoPrintItem,
      autoPrintLabel: record.autoPrintLabel,
    });
    setIsConfigModalVisible(true);
  };

  const handleDelete = (record: StoreLink) => {
    Modal.confirm({
      title: 'Xác nhận xoá',
      content: `Bạn có chắc muốn xoá liên kết "${record.storeName}"?`,
      okText: 'Xoá',
      okType: 'danger',
      cancelText: 'Huỷ',
      onOk: () => {
        setStoreLinks(storeLinks.filter((s) => s.id !== record.id));
        message.success('Đã xoá liên kết thành công');
      },
    });
  };

  const handleSync = (record: StoreLink) => {
    message.loading(`Đang đồng bộ ${record.storeName}...`, 1.5).then(() => {
      message.success('Đồng bộ thành công');
    });
  };

  const handleToggleActive = (record: StoreLink, checked: boolean) => {
    setStoreLinks(
      storeLinks.map((s) => (s.id === record.id ? { ...s, isActive: checked } : s))
    );
    message.success(checked ? 'Đã kích hoạt liên kết' : 'Đã tạm dừng liên kết');
  };

  const handleSaveLink = (values: any) => {
    if (editingLink) {
      setStoreLinks(
        storeLinks.map((s) => (s.id === editingLink.id ? { ...s, ...values } : s))
      );
      message.success('Cập nhật liên kết thành công');
    } else {
      const newLink: StoreLink = {
        id: `link-${Date.now()}`,
        ...values,
        branch: mockBranches.find((b) => b.id === values.branchId),
        isActive: true,
        lastSyncAt: new Date().toISOString(),
        autoConfirm: false,
        autoPrintBill: false,
        autoPrintItem: false,
        autoPrintLabel: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setStoreLinks([...storeLinks, newLink]);
      message.success('Thêm liên kết mới thành công');
    }
    setIsModalVisible(false);
  };

  const handleSaveConfig = (values: any) => {
    if (editingLink) {
      setStoreLinks(
        storeLinks.map((s) => (s.id === editingLink.id ? { ...s, ...values } : s))
      );
      message.success('Lưu cấu hình thành công');
    }
    setIsConfigModalVisible(false);
  };

  const columns = [
    {
      title: 'Cửa hàng',
      key: 'store',
      render: (_: any, record: StoreLink) => (
        <Space direction="vertical" size={0}>
          <Space>
            <Text strong>{record.storeName}</Text>
            {record.isActive ? (
              <Badge status="success" />
            ) : (
              <Badge status="default" />
            )}
          </Space>
          <Text type="secondary" style={{ fontSize: 12 }}>
            ID: {record.storeId}
          </Text>
        </Space>
      ),
    },
    {
      title: 'Nền tảng',
      dataIndex: 'platform',
      key: 'platform',
      width: 130,
      render: (platform: FoodPlatform) => (
        <Tag color={getPlatformColor(platform)} style={{ margin: 0 }}>
          {getPlatformName(platform)}
        </Tag>
      ),
    },
    {
      title: 'Chi nhánh liên kết',
      dataIndex: ['branch', 'name'],
      key: 'branch',
      width: 200,
    },
    {
      title: 'Tài khoản',
      dataIndex: 'username',
      key: 'username',
      width: 150,
    },
    {
      title: 'Cấu hình',
      key: 'config',
      width: 200,
      render: (_: any, record: StoreLink) => (
        <Space size={4} wrap>
          <Tooltip title="Tự động xác nhận">
            <Tag color={record.autoConfirm ? 'green' : 'default'}>Auto XN</Tag>
          </Tooltip>
          <Tooltip title="In hoá đơn">
            <Tag color={record.autoPrintBill ? 'blue' : 'default'}>In Bill</Tag>
          </Tooltip>
          <Tooltip title="In phiếu món">
            <Tag color={record.autoPrintItem ? 'purple' : 'default'}>In Món</Tag>
          </Tooltip>
          <Tooltip title="In tem">
            <Tag color={record.autoPrintLabel ? 'cyan' : 'default'}>In Tem</Tag>
          </Tooltip>
        </Space>
      ),
    },
    {
      title: 'Đồng bộ lần cuối',
      dataIndex: 'lastSyncAt',
      key: 'lastSyncAt',
      width: 150,
      render: (date: string) => (
        <Space direction="vertical" size={0}>
          <Text style={{ fontSize: 13 }}>{formatDateTime(date)}</Text>
          <Text type="secondary" style={{ fontSize: 11 }}>
            {getTimeAgo(date)}
          </Text>
        </Space>
      ),
    },
    {
      title: 'Trạng thái',
      key: 'status',
      width: 100,
      render: (_: any, record: StoreLink) => (
        <Switch
          checked={record.isActive}
          onChange={(checked) => handleToggleActive(record, checked)}
          checkedChildren={<CheckCircleOutlined />}
          unCheckedChildren={<CloseCircleOutlined />}
        />
      ),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 180,
      render: (_: any, record: StoreLink) => (
        <Space>
          <Tooltip title="Đồng bộ">
            <Button
              size="small"
              icon={<SyncOutlined />}
              onClick={() => handleSync(record)}
            />
          </Tooltip>
          <Tooltip title="Cấu hình">
            <Button
              size="small"
              icon={<SettingOutlined />}
              onClick={() => handleConfig(record)}
            />
          </Tooltip>
          <Tooltip title="Sửa">
            <Button
              size="small"
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
            />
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

  const activeCount = storeLinks.filter((s) => s.isActive).length;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <Title level={4} style={{ margin: 0 }}>
            Liên kết cửa hàng
          </Title>
          <Text type="secondary">
            Quản lý liên kết giữa chi nhánh và cửa hàng trên các nền tảng
          </Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAddNew}>
          Thêm liên kết mới
        </Button>
      </div>

      {/* Summary Cards */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={8}>
          <Card size="small">
            <Space>
              <LinkOutlined style={{ fontSize: 24, color: '#1890ff' }} />
              <div>
                <Text type="secondary">Tổng liên kết</Text>
                <Title level={4} style={{ margin: 0 }}>
                  {storeLinks.length}
                </Title>
              </div>
            </Space>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card size="small">
            <Space>
              <CheckCircleOutlined style={{ fontSize: 24, color: '#52c41a' }} />
              <div>
                <Text type="secondary">Đang hoạt động</Text>
                <Title level={4} style={{ margin: 0, color: '#52c41a' }}>
                  {activeCount}
                </Title>
              </div>
            </Space>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card size="small">
            <Space>
              <DisconnectOutlined style={{ fontSize: 24, color: '#ff4d4f' }} />
              <div>
                <Text type="secondary">Tạm dừng</Text>
                <Title level={4} style={{ margin: 0, color: '#ff4d4f' }}>
                  {storeLinks.length - activeCount}
                </Title>
              </div>
            </Space>
          </Card>
        </Col>
      </Row>

      <Card>
        <Table
          columns={columns}
          dataSource={storeLinks}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Tổng ${total} liên kết`,
          }}
          scroll={{ x: 1300 }}
        />
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        title={editingLink ? 'Sửa liên kết cửa hàng' : 'Thêm liên kết mới'}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
        width={600}
      >
        <Alert
          message="Lưu ý"
          description="Hãy đảm bảo thông tin tài khoản chính xác để hệ thống có thể đồng bộ đơn hàng."
          type="info"
          showIcon
          style={{ marginBottom: 16 }}
        />
        <Form form={form} layout="vertical" onFinish={handleSaveLink}>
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
                name="branchId"
                label="Chi nhánh"
                rules={[{ required: true, message: 'Vui lòng chọn chi nhánh' }]}
              >
                <Select placeholder="Chọn chi nhánh">
                  {mockBranches.map((branch) => (
                    <Select.Option key={branch.id} value={branch.id}>
                      {branch.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="storeName"
            label="Tên cửa hàng trên nền tảng"
            rules={[{ required: true, message: 'Vui lòng nhập tên cửa hàng' }]}
          >
            <Input placeholder="VD: Nhà hàng ABC - Quận 1" />
          </Form.Item>

          <Form.Item
            name="storeId"
            label="ID cửa hàng trên nền tảng"
            rules={[{ required: true, message: 'Vui lòng nhập ID cửa hàng' }]}
          >
            <Input placeholder="VD: grab-store-001" />
          </Form.Item>

          <Divider>Thông tin đăng nhập</Divider>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="username"
                label="Tên đăng nhập"
                rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập' }]}
              >
                <Input placeholder="Nhập tên đăng nhập" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="password"
                label="Mật khẩu"
                rules={[{ required: !editingLink, message: 'Vui lòng nhập mật khẩu' }]}
              >
                <Input.Password
                  placeholder={editingLink ? 'Để trống nếu không đổi' : 'Nhập mật khẩu'}
                  iconRender={(visible) => (visible ? <EyeOutlined /> : <EyeInvisibleOutlined />)}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setIsModalVisible(false)}>Huỷ</Button>
              <Button type="primary" htmlType="submit">
                {editingLink ? 'Cập nhật' : 'Thêm mới'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Config Modal */}
      <Modal
        title={
          <Space>
            <SettingOutlined />
            <span>Cấu hình cửa hàng</span>
          </Space>
        }
        open={isConfigModalVisible}
        onCancel={() => setIsConfigModalVisible(false)}
        footer={null}
        width={500}
      >
        {editingLink && (
          <>
            <Descriptions bordered size="small" column={1} style={{ marginBottom: 16 }}>
              <Descriptions.Item label="Cửa hàng">{editingLink.storeName}</Descriptions.Item>
              <Descriptions.Item label="Nền tảng">
                <Tag color={getPlatformColor(editingLink.platform)}>
                  {getPlatformName(editingLink.platform)}
                </Tag>
              </Descriptions.Item>
            </Descriptions>

            <Form form={configForm} layout="vertical" onFinish={handleSaveConfig}>
              <Form.Item
                name="autoConfirm"
                label="Tự động xác nhận đơn"
                valuePropName="checked"
                extra="Đơn hàng sẽ được tự động xác nhận ngay khi nhận được"
              >
                <Switch />
              </Form.Item>

              <Divider>Cấu hình in ấn</Divider>

              <Form.Item
                name="autoPrintBill"
                label="Tự động in hoá đơn"
                valuePropName="checked"
                extra="In hoá đơn khi đơn được xác nhận"
              >
                <Switch />
              </Form.Item>

              <Form.Item
                name="autoPrintItem"
                label="Tự động in phiếu món"
                valuePropName="checked"
                extra="In phiếu món gửi vào bếp"
              >
                <Switch />
              </Form.Item>

              <Form.Item
                name="autoPrintLabel"
                label="Tự động in tem"
                valuePropName="checked"
                extra="In tem dán lên bao bì"
              >
                <Switch />
              </Form.Item>

              <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
                <Space>
                  <Button onClick={() => setIsConfigModalVisible(false)}>Huỷ</Button>
                  <Button type="primary" htmlType="submit">
                    Lưu cấu hình
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </>
        )}
      </Modal>
    </div>
  );
};

export default StoreLinks;
