import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, Like } from 'typeorm';
import { Order, OrderItem, OrderStatus, Platform, OrderType } from '../../database/entities';
import { OrderFilterDto, UpdateOrderStatusDto } from './dto';

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemRepository: Repository<OrderItem>,
  ) {}

  async findAll(filter: OrderFilterDto): Promise<PaginatedResponse<Order>> {
    const query = this.orderRepository
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.branch', 'branch')
      .leftJoinAndSelect('order.foodAppAccount', 'foodAppAccount')
      .leftJoinAndSelect('order.items', 'items');

    if (filter.branchId) {
      query.andWhere('order.branchId = :branchId', { branchId: filter.branchId });
    }

    if (filter.platform) {
      query.andWhere('order.platform = :platform', { platform: filter.platform });
    }

    if (filter.status) {
      query.andWhere('order.status = :status', { status: filter.status });
    }

    if (filter.orderType) {
      query.andWhere('order.orderType = :orderType', { orderType: filter.orderType });
    }

    if (filter.startDate && filter.endDate) {
      query.andWhere('order.createdAt BETWEEN :startDate AND :endDate', {
        startDate: filter.startDate,
        endDate: filter.endDate,
      });
    }

    if (filter.search) {
      query.andWhere(
        '(order.externalOrderId ILIKE :search OR order.customerName ILIKE :search OR order.customerPhone ILIKE :search)',
        { search: `%${filter.search}%` },
      );
    }

    const page = filter.page || 1;
    const pageSize = filter.pageSize || 10;
    const skip = (page - 1) * pageSize;

    const [items, total] = await query
      .orderBy('order.createdAt', 'DESC')
      .skip(skip)
      .take(pageSize)
      .getManyAndCount();

    return {
      items,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  }

  async findOne(id: string): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: { id },
      relations: ['branch', 'foodAppAccount', 'items'],
    });

    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }

    return order;
  }

  async updateStatus(id: string, dto: UpdateOrderStatusDto): Promise<Order> {
    const order = await this.findOne(id);

    order.status = dto.status;

    switch (dto.status) {
      case OrderStatus.CONFIRMED:
        order.confirmedAt = new Date();
        break;
      case OrderStatus.COMPLETED:
        order.completedAt = new Date();
        break;
      case OrderStatus.CANCELLED:
        order.cancelledAt = new Date();
        order.cancelReason = dto.reason;
        break;
    }

    return this.orderRepository.save(order);
  }

  async printOrder(
    id: string,
    type: 'bill' | 'items' | 'labels',
  ): Promise<{ success: boolean }> {
    const order = await this.findOne(id);

    if (!order.printStatus) {
      order.printStatus = {
        billPrinted: false,
        itemsPrinted: false,
        labelsPrinted: false,
      };
    }

    switch (type) {
      case 'bill':
        order.printStatus.billPrinted = true;
        break;
      case 'items':
        order.printStatus.itemsPrinted = true;
        break;
      case 'labels':
        order.printStatus.labelsPrinted = true;
        break;
    }

    await this.orderRepository.save(order);

    // TODO: Implement actual printing logic
    return { success: true };
  }

  async getNewOrdersCount(branchId?: string): Promise<number> {
    const query = this.orderRepository
      .createQueryBuilder('order')
      .where('order.status = :status', { status: OrderStatus.NEW });

    if (branchId) {
      query.andWhere('order.branchId = :branchId', { branchId });
    }

    return query.getCount();
  }

  async getDashboardStats(branchId?: string): Promise<{
    todayOrders: number;
    todayRevenue: number;
    pendingOrders: number;
    completedOrders: number;
    cancelledOrders: number;
    ordersByPlatform: { platform: Platform; orders: number; revenue: number }[];
    recentOrders: Order[];
  }> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const query = this.orderRepository
      .createQueryBuilder('order')
      .where('order.createdAt >= :today AND order.createdAt < :tomorrow', {
        today,
        tomorrow,
      });

    if (branchId) {
      query.andWhere('order.branchId = :branchId', { branchId });
    }

    const todayOrders = await query.getMany();

    const todayOrdersCount = todayOrders.length;
    const todayRevenue = todayOrders.reduce(
      (sum, order) => sum + Number(order.total),
      0,
    );
    const pendingOrders = todayOrders.filter(
      (o) => o.status === OrderStatus.NEW || o.status === OrderStatus.CONFIRMED,
    ).length;
    const completedOrders = todayOrders.filter(
      (o) => o.status === OrderStatus.COMPLETED,
    ).length;
    const cancelledOrders = todayOrders.filter(
      (o) => o.status === OrderStatus.CANCELLED,
    ).length;

    // Orders by platform
    const platforms = [Platform.GRABFOOD, Platform.SHOPEEFOOD, Platform.BEFOOD];
    const ordersByPlatform = platforms.map((platform) => {
      const platformOrders = todayOrders.filter((o) => o.platform === platform);
      return {
        platform,
        orders: platformOrders.length,
        revenue: platformOrders.reduce(
          (sum, order) => sum + Number(order.total),
          0,
        ),
      };
    });

    // Recent orders
    const recentOrders = await this.orderRepository.find({
      where: branchId ? { branchId } : {},
      relations: ['branch', 'foodAppAccount', 'items'],
      order: { createdAt: 'DESC' },
      take: 5,
    });

    return {
      todayOrders: todayOrdersCount,
      todayRevenue,
      pendingOrders,
      completedOrders,
      cancelledOrders,
      ordersByPlatform,
      recentOrders,
    };
  }
}
