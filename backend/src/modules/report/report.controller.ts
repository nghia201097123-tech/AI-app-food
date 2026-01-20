import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ReportService } from './report.service';
import { ReportFilterDto } from './dto';

@ApiTags('Reports')
@Controller('reports')
export class ReportController {
  constructor(private readonly reportService: ReportService) {}

  @Get('orders')
  @ApiOperation({ summary: 'Get order report' })
  @ApiResponse({ status: 200, description: 'Return order report' })
  getOrderReport(@Query() filter: ReportFilterDto) {
    return this.reportService.getOrderReport(filter);
  }

  @Get('revenue-by-day')
  @ApiOperation({ summary: 'Get revenue by day' })
  @ApiResponse({ status: 200, description: 'Return revenue by day' })
  getRevenueByDay(@Query() filter: ReportFilterDto) {
    return this.reportService.getRevenueByDay(filter);
  }

  @Get('top-selling')
  @ApiOperation({ summary: 'Get top selling items' })
  @ApiResponse({ status: 200, description: 'Return top selling items' })
  getTopSellingItems(@Query() filter: ReportFilterDto) {
    return this.reportService.getTopSellingItems(filter);
  }
}
