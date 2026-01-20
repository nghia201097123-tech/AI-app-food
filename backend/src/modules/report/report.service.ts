import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Order, OrderStatus, Platform } from '../../database/entities';
import { ReportFilterDto } from './dto';

export interface OrderReport {
  totalOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  ordersByStatus: Record<OrderStatus, number>;
  ordersByPlatform: Record<Platform, number>;
}

@Injectable()
export class ReportService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
  ) {}

  async getOrderReport(filter: ReportFilterDto): Promise<OrderReport> {
    const query = this.orderRepository.createQueryBuilder('order');

    if (filter.branchId) {
      query.andWhere('order.branchId = :branchId', { branchId: filter.branchId });
    }

    if (filter.startDate && filter.endDate) {
      query.andWhere('order.createdAt BETWEEN :startDate AND :endDate', {
        startDate: new Date(filter.startDate),
        endDate: new Date(filter.endDate),
      });
    }

    const orders = await query.getMany();

    const totalOrders = orders.length;
    const totalRevenue = orders.reduce(
      (sum, order) => sum + Number(order.total),
      0,
    );
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // Orders by status
    const ordersByStatus = {
      [OrderStatus.NEW]: 0,
      [OrderStatus.CONFIRMED]: 0,
      [OrderStatus.COMPLETED]: 0,
      [OrderStatus.CANCELLED]: 0,
    };
    orders.forEach((order) => {
      ordersByStatus[order.status]++;
    });

    // Orders by platform
    const ordersByPlatform = {
      [Platform.GRABFOOD]: 0,
      [Platform.SHOPEEFOOD]: 0,
      [Platform.BEFOOD]: 0,
    };
    orders.forEach((order) => {
      ordersByPlatform[order.platform]++;
    });

    return {
      totalOrders,
      totalRevenue,
      averageOrderValue,
      ordersByStatus,
      ordersByPlatform,
    };
  }

  async getRevenueByDay(filter: ReportFilterDto): Promise<
    {
      date: string;
      orders: number;
      revenue: number;
    }[]
  > {
    const query = this.orderRepository
      .createQueryBuilder('order')
      .select("DATE(order.createdAt)", 'date')
      .addSelect('COUNT(*)', 'orders')
      .addSelect('SUM(order.total)', 'revenue')
      .groupBy("DATE(order.createdAt)")
      .orderBy('date', 'ASC');

    if (filter.branchId) {
      query.andWhere('order.branchId = :branchId', { branchId: filter.branchId });
    }

    if (filter.startDate && filter.endDate) {
      query.andWhere('order.createdAt BETWEEN :startDate AND :endDate', {
        startDate: new Date(filter.startDate),
        endDate: new Date(filter.endDate),
      });
    }

    const result = await query.getRawMany();

    return result.map((row) => ({
      date: row.date,
      orders: parseInt(row.orders, 10),
      revenue: parseFloat(row.revenue) || 0,
    }));
  }

  async getTopSellingItems(filter: ReportFilterDto): Promise<
    {
      itemName: string;
      quantity: number;
      revenue: number;
    }[]
  > {
    const query = this.orderRepository
      .createQueryBuilder('order')
      .leftJoin('order.items', 'item')
      .select('item.itemName', 'itemName')
      .addSelect('SUM(item.quantity)', 'quantity')
      .addSelect('SUM(item.totalPrice)', 'revenue')
      .groupBy('item.itemName')
      .orderBy('quantity', 'DESC')
      .limit(10);

    if (filter.branchId) {
      query.andWhere('order.branchId = :branchId', { branchId: filter.branchId });
    }

    if (filter.startDate && filter.endDate) {
      query.andWhere('order.createdAt BETWEEN :startDate AND :endDate', {
        startDate: new Date(filter.startDate),
        endDate: new Date(filter.endDate),
      });
    }

    const result = await query.getRawMany();

    return result.map((row) => ({
      itemName: row.itemName,
      quantity: parseInt(row.quantity, 10),
      revenue: parseFloat(row.revenue) || 0,
    }));
  }
}
