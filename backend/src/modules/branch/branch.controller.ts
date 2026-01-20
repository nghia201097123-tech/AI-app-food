import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { BranchService } from './branch.service';
import { CreateBranchDto, UpdateBranchDto, UpdateOrderConfigDto } from './dto';

@ApiTags('Branches')
@Controller('branches')
export class BranchController {
  constructor(private readonly branchService: BranchService) {}

  @Get()
  @ApiOperation({ summary: 'Get all branches' })
  @ApiResponse({ status: 200, description: 'Return all branches' })
  findAll(@Query('tenantId') tenantId?: string) {
    return this.branchService.findAll(tenantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a branch by ID' })
  @ApiResponse({ status: 200, description: 'Return the branch' })
  @ApiResponse({ status: 404, description: 'Branch not found' })
  findOne(@Param('id') id: string) {
    return this.branchService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new branch' })
  @ApiResponse({ status: 201, description: 'Branch created successfully' })
  create(@Body() dto: CreateBranchDto) {
    // TODO: Get tenantId from authenticated user
    const tenantId = '1';
    return this.branchService.create(tenantId, dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a branch' })
  @ApiResponse({ status: 200, description: 'Branch updated successfully' })
  @ApiResponse({ status: 404, description: 'Branch not found' })
  update(@Param('id') id: string, @Body() dto: UpdateBranchDto) {
    return this.branchService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a branch' })
  @ApiResponse({ status: 200, description: 'Branch deleted successfully' })
  @ApiResponse({ status: 404, description: 'Branch not found' })
  remove(@Param('id') id: string) {
    return this.branchService.remove(id);
  }

  // Order Config endpoints
  @Get(':id/config')
  @ApiOperation({ summary: 'Get order config for a branch' })
  getOrderConfig(@Param('id') branchId: string) {
    return this.branchService.getOrderConfig(branchId);
  }

  @Put(':id/config')
  @ApiOperation({ summary: 'Update order config for a branch' })
  updateOrderConfig(
    @Param('id') branchId: string,
    @Body() dto: UpdateOrderConfigDto,
  ) {
    return this.branchService.updateOrderConfig(branchId, dto);
  }
}
