import React, { useState } from 'react';
import {
  Card,
  Tabs,
  Form,
  Input,
  Switch,
  Button,
  Select,
  InputNumber,
  Space,
  Typography,
  Divider,
  Table,
  Tag,
  message,
  Row,
  Col,
  Alert,
  Modal,
} from 'antd';
import {
  SettingOutlined,
  BellOutlined,
  PrinterOutlined,
  ShopOutlined,
  UserOutlined,
  SafetyOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
} from '@ant-design/icons';
import { mockBranches } from '../mock/data';
import { Branch } from '../types';

const { Title, Text, Paragraph } = Typography;

const Settings: React.FC = () => {
  const [generalForm] = Form.useForm();
  const [notificationForm] = Form.useForm();
  const [printForm] = Form.useForm();
  const [branches, setBranches] = useState<Branch[]>(mockBranches);
  const [isBranchModalVisible, setIsBranchModalVisible] = useState(false);
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null);
  const [branchForm] = Form.useForm();

  const handleSaveGeneral = (values: any) => {
    console.log('General settings:', values);
    message.success('Lưu cài đặt chung thành công');
  };

  const handleSaveNotification = (values: any) => {
    console.log('Notification settings:', values);
    message.success('Lưu cài đặt thông báo thành công');
  };

  const handleSavePrint = (values: any) => {
    console.log('Print settings:', values);
    message.success('Lưu cài đặt in ấn thành công');
  };

  const handleAddBranch = () => {
    setEditingBranch(null);
    branchForm.resetFields();
    setIsBranchModalVisible(true);
  };

  const handleEditBranch = (record: Branch) => {
    setEditingBranch(record);
    branchForm.setFieldsValue(record);
    setIsBranchModalVisible(true);
  };

  const handleDeleteBranch = (record: Branch) => {
    Modal.confirm({
      title: 'Xác nhận xoá',
      content: `Bạn có chắc muốn xoá chi nhánh "${record.name}"?`,
      okText: 'Xoá',
      okType: 'danger',
      cancelText: 'Huỷ',
      onOk: () => {
        setBranches(branches.filter((b) => b.id !== record.id));
        message.success('Đã xoá chi nhánh thành công');
      },
    });
  };

  const handleSaveBranch = (values: any) => {
    if (editingBranch) {
      setBranches(
        branches.map((b) => (b.id === editingBranch.id ? { ...b, ...values } : b))
      );
      message.success('Cập nhật chi nhánh thành công');
    } else {
      const newBranch: Branch = {
        id: `branch-${Date.now()}`,
        ...values,
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setBranches([...branches, newBranch]);
      message.success('Thêm chi nhánh mới thành công');
    }
    setIsBranchModalVisible(false);
  };

  const branchColumns = [
    {
      title: 'Tên chi nhánh',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Địa chỉ',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (isActive: boolean) => (
        <Tag color={isActive ? 'green' : 'red'}>
          {isActive ? 'Hoạt động' : 'Ngừng'}
        </Tag>
      ),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      render: (_: any, record: Branch) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => handleEditBranch(record)} />
          <Button size="small" danger icon={<DeleteOutlined />} onClick={() => handleDeleteBranch(record)} />
        </Space>
      ),
    },
  ];

  const tabItems = [
    {
      key: 'general',
      label: (
        <Space>
          <SettingOutlined />
          Cài đặt chung
        </Space>
      ),
      children: (
        <Card>
          <Form
            form={generalForm}
            layout="vertical"
            onFinish={handleSaveGeneral}
            initialValues={{
              companyName: 'Nhà hàng ABC',
              fetchInterval: 5,
              autoSync: true,
              timezone: 'Asia/Ho_Chi_Minh',
            }}
          >
            <Row gutter={24}>
              <Col xs={24} md={12}>
                <Form.Item
                  name="companyName"
                  label="Tên doanh nghiệp"
                  rules={[{ required: true, message: 'Vui lòng nhập tên' }]}
                >
                  <Input placeholder="Nhập tên doanh nghiệp" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item name="timezone" label="Múi giờ">
                  <Select
                    options={[
                      { value: 'Asia/Ho_Chi_Minh', label: 'Vietnam (GMT+7)' },
                      { value: 'Asia/Bangkok', label: 'Bangkok (GMT+7)' },
                    ]}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Divider plain>Đồng bộ đơn hàng</Divider>

            <Row gutter={24}>
              <Col xs={24} md={12}>
                <Form.Item
                  name="fetchInterval"
                  label="Chu kỳ lấy đơn (giây)"
                  extra="Khoảng thời gian giữa mỗi lần fetch đơn từ các nền tảng"
                >
                  <InputNumber min={3} max={60} style={{ width: '100%' }} addonAfter="giây" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  name="autoSync"
                  label="Tự động đồng bộ"
                  valuePropName="checked"
                  extra="Tự động bật đồng bộ khi khởi động hệ thống"
                >
                  <Switch />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item>
              <Button type="primary" htmlType="submit">
                Lưu cài đặt
              </Button>
            </Form.Item>
          </Form>
        </Card>
      ),
    },
    {
      key: 'branches',
      label: (
        <Space>
          <ShopOutlined />
          Chi nhánh
        </Space>
      ),
      children: (
        <Card
          title="Quản lý chi nhánh"
          extra={
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAddBranch}>
              Thêm chi nhánh
            </Button>
          }
        >
          <Table columns={branchColumns} dataSource={branches} rowKey="id" pagination={false} />
        </Card>
      ),
    },
    {
      key: 'notification',
      label: (
        <Space>
          <BellOutlined />
          Thông báo
        </Space>
      ),
      children: (
        <Card>
          <Form
            form={notificationForm}
            layout="vertical"
            onFinish={handleSaveNotification}
            initialValues={{
              enableSound: true,
              soundFile: 'notification-1.mp3',
              enableDesktopNotification: true,
              notifyNewOrder: true,
              notifyCancelOrder: true,
              repeatInterval: 30,
            }}
          >
            <Alert
              message="Cài đặt thông báo"
              description="Cấu hình cách hệ thống thông báo khi có đơn hàng mới hoặc đơn bị huỷ."
              type="info"
              showIcon
              style={{ marginBottom: 24 }}
            />

            <Row gutter={24}>
              <Col xs={24} md={12}>
                <Form.Item
                  name="enableSound"
                  label="Bật âm thanh thông báo"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item name="soundFile" label="Âm thanh thông báo">
                  <Select
                    options={[
                      { value: 'notification-1.mp3', label: 'Tiếng chuông 1' },
                      { value: 'notification-2.mp3', label: 'Tiếng chuông 2' },
                      { value: 'notification-3.mp3', label: 'Tiếng chuông 3' },
                    ]}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={24}>
              <Col xs={24} md={12}>
                <Form.Item
                  name="enableDesktopNotification"
                  label="Thông báo trên màn hình"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  name="repeatInterval"
                  label="Lặp lại thông báo (giây)"
                  extra="Nếu chưa xử lý, lặp lại sau X giây"
                >
                  <InputNumber min={10} max={300} style={{ width: '100%' }} addonAfter="giây" />
                </Form.Item>
              </Col>
            </Row>

            <Divider plain>Loại thông báo</Divider>

            <Row gutter={24}>
              <Col xs={24} md={12}>
                <Form.Item
                  name="notifyNewOrder"
                  label="Thông báo đơn mới"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  name="notifyCancelOrder"
                  label="Thông báo đơn huỷ"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item>
              <Button type="primary" htmlType="submit">
                Lưu cài đặt
              </Button>
            </Form.Item>
          </Form>
        </Card>
      ),
    },
    {
      key: 'printing',
      label: (
        <Space>
          <PrinterOutlined />
          In ấn
        </Space>
      ),
      children: (
        <Card>
          <Form
            form={printForm}
            layout="vertical"
            onFinish={handleSavePrint}
            initialValues={{
              billPrinter: 'printer-1',
              itemPrinter: 'printer-1',
              labelPrinter: 'printer-2',
              billCopies: 1,
              itemCopies: 1,
              labelCopies: 1,
              printLogo: true,
              printQR: true,
            }}
          >
            <Alert
              message="Cấu hình máy in"
              description="Cài đặt máy in cho hoá đơn, phiếu món và tem nhãn."
              type="info"
              showIcon
              style={{ marginBottom: 24 }}
            />

            <Divider plain>Máy in hoá đơn</Divider>
            <Row gutter={24}>
              <Col xs={24} md={12}>
                <Form.Item name="billPrinter" label="Chọn máy in">
                  <Select
                    options={[
                      { value: 'printer-1', label: 'Máy in 1 - Quầy thu ngân' },
                      { value: 'printer-2', label: 'Máy in 2 - Bếp' },
                    ]}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={6}>
                <Form.Item name="billCopies" label="Số bản in">
                  <InputNumber min={1} max={5} style={{ width: '100%' }} />
                </Form.Item>
              </Col>
              <Col xs={24} md={6}>
                <Form.Item name="printLogo" label="In logo" valuePropName="checked">
                  <Switch />
                </Form.Item>
              </Col>
            </Row>

            <Divider plain>Máy in phiếu món (Bếp)</Divider>
            <Row gutter={24}>
              <Col xs={24} md={12}>
                <Form.Item name="itemPrinter" label="Chọn máy in">
                  <Select
                    options={[
                      { value: 'printer-1', label: 'Máy in 1 - Quầy thu ngân' },
                      { value: 'printer-2', label: 'Máy in 2 - Bếp' },
                    ]}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={6}>
                <Form.Item name="itemCopies" label="Số bản in">
                  <InputNumber min={1} max={5} style={{ width: '100%' }} />
                </Form.Item>
              </Col>
            </Row>

            <Divider plain>Máy in tem</Divider>
            <Row gutter={24}>
              <Col xs={24} md={12}>
                <Form.Item name="labelPrinter" label="Chọn máy in">
                  <Select
                    options={[
                      { value: 'printer-1', label: 'Máy in 1 - Quầy thu ngân' },
                      { value: 'printer-2', label: 'Máy in 2 - Bếp' },
                    ]}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={6}>
                <Form.Item name="labelCopies" label="Số bản in">
                  <InputNumber min={1} max={5} style={{ width: '100%' }} />
                </Form.Item>
              </Col>
              <Col xs={24} md={6}>
                <Form.Item name="printQR" label="In mã QR" valuePropName="checked">
                  <Switch />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item>
              <Space>
                <Button type="primary" htmlType="submit">
                  Lưu cài đặt
                </Button>
                <Button>Test in</Button>
              </Space>
            </Form.Item>
          </Form>
        </Card>
      ),
    },
    {
      key: 'account',
      label: (
        <Space>
          <UserOutlined />
          Tài khoản
        </Space>
      ),
      children: (
        <Card>
          <Row gutter={24}>
            <Col xs={24} md={12}>
              <Card title="Thông tin tài khoản" type="inner">
                <Form layout="vertical">
                  <Form.Item label="Email">
                    <Input value="admin@restaurant.com" disabled />
                  </Form.Item>
                  <Form.Item label="Tên hiển thị">
                    <Input placeholder="Nhập tên hiển thị" defaultValue="Admin" />
                  </Form.Item>
                  <Button type="primary">Cập nhật</Button>
                </Form>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card title="Đổi mật khẩu" type="inner">
                <Form layout="vertical">
                  <Form.Item label="Mật khẩu hiện tại">
                    <Input.Password placeholder="Nhập mật khẩu hiện tại" />
                  </Form.Item>
                  <Form.Item label="Mật khẩu mới">
                    <Input.Password placeholder="Nhập mật khẩu mới" />
                  </Form.Item>
                  <Form.Item label="Xác nhận mật khẩu">
                    <Input.Password placeholder="Nhập lại mật khẩu mới" />
                  </Form.Item>
                  <Button type="primary">Đổi mật khẩu</Button>
                </Form>
              </Card>
            </Col>
          </Row>
        </Card>
      ),
    },
  ];

  return (
    <div>
      <Title level={4} style={{ marginBottom: 24 }}>
        <SettingOutlined /> Cài đặt hệ thống
      </Title>

      <Tabs items={tabItems} tabPosition="left" style={{ minHeight: 500 }} />

      {/* Branch Modal */}
      <Modal
        title={editingBranch ? 'Sửa chi nhánh' : 'Thêm chi nhánh mới'}
        open={isBranchModalVisible}
        onCancel={() => setIsBranchModalVisible(false)}
        footer={null}
      >
        <Form form={branchForm} layout="vertical" onFinish={handleSaveBranch}>
          <Form.Item
            name="name"
            label="Tên chi nhánh"
            rules={[{ required: true, message: 'Vui lòng nhập tên chi nhánh' }]}
          >
            <Input placeholder="VD: Chi nhánh Quận 1" />
          </Form.Item>
          <Form.Item
            name="address"
            label="Địa chỉ"
            rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}
          >
            <Input.TextArea placeholder="Nhập địa chỉ chi nhánh" rows={2} />
          </Form.Item>
          <Form.Item
            name="phone"
            label="Số điện thoại"
            rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}
          >
            <Input placeholder="VD: 028-1234-5678" />
          </Form.Item>
          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setIsBranchModalVisible(false)}>Huỷ</Button>
              <Button type="primary" htmlType="submit">
                {editingBranch ? 'Cập nhật' : 'Thêm mới'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Settings;
