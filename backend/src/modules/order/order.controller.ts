import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { OrderService } from './order.service';
import { OrderFilterDto, UpdateOrderStatusDto } from './dto';

@ApiTags('Orders')
@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Get()
  @ApiOperation({ summary: 'Get all orders with filters' })
  @ApiResponse({ status: 200, description: 'Return filtered orders' })
  findAll(@Query() filter: OrderFilterDto) {
    return this.orderService.findAll(filter);
  }

  @Get('new-count')
  @ApiOperation({ summary: 'Get count of new orders' })
  @ApiResponse({ status: 200, description: 'Return new orders count' })
  getNewOrdersCount(@Query('branchId') branchId?: string) {
    return this.orderService.getNewOrdersCount(branchId);
  }

  @Get('dashboard')
  @ApiOperation({ summary: 'Get dashboard statistics' })
  @ApiResponse({ status: 200, description: 'Return dashboard stats' })
  getDashboardStats(@Query('branchId') branchId?: string) {
    return this.orderService.getDashboardStats(branchId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an order by ID' })
  @ApiResponse({ status: 200, description: 'Return the order' })
  @ApiResponse({ status: 404, description: 'Order not found' })
  findOne(@Param('id') id: string) {
    return this.orderService.findOne(id);
  }

  @Put(':id/status')
  @ApiOperation({ summary: 'Update order status' })
  @ApiResponse({ status: 200, description: 'Status updated successfully' })
  @ApiResponse({ status: 404, description: 'Order not found' })
  updateStatus(@Param('id') id: string, @Body() dto: UpdateOrderStatusDto) {
    return this.orderService.updateStatus(id, dto);
  }

  @Post(':id/print/:type')
  @ApiOperation({ summary: 'Print order (bill, items, or labels)' })
  @ApiResponse({ status: 200, description: 'Print triggered' })
  printOrder(
    @Param('id') id: string,
    @Param('type') type: 'bill' | 'items' | 'labels',
  ) {
    return this.orderService.printOrder(id, type);
  }
}
