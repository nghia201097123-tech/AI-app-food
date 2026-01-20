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
import { FoodAppAccountService } from './food-app-account.service';
import { CreateFoodAppAccountDto, UpdateFoodAppAccountDto } from './dto';

@ApiTags('Food App Accounts')
@Controller('food-app-accounts')
export class FoodAppAccountController {
  constructor(private readonly accountService: FoodAppAccountService) {}

  @Get()
  @ApiOperation({ summary: 'Get all food app accounts' })
  @ApiResponse({ status: 200, description: 'Return all accounts' })
  findAll(@Query('branchId') branchId?: string) {
    return this.accountService.findAll(branchId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an account by ID' })
  @ApiResponse({ status: 200, description: 'Return the account' })
  @ApiResponse({ status: 404, description: 'Account not found' })
  findOne(@Param('id') id: string) {
    return this.accountService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new food app account' })
  @ApiResponse({ status: 201, description: 'Account created successfully' })
  create(@Body() dto: CreateFoodAppAccountDto) {
    return this.accountService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update an account' })
  @ApiResponse({ status: 200, description: 'Account updated successfully' })
  @ApiResponse({ status: 404, description: 'Account not found' })
  update(@Param('id') id: string, @Body() dto: UpdateFoodAppAccountDto) {
    return this.accountService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an account' })
  @ApiResponse({ status: 200, description: 'Account deleted successfully' })
  @ApiResponse({ status: 404, description: 'Account not found' })
  remove(@Param('id') id: string) {
    return this.accountService.remove(id);
  }

  @Post(':id/toggle-active')
  @ApiOperation({ summary: 'Toggle account active status' })
  @ApiResponse({ status: 200, description: 'Status toggled successfully' })
  toggleActive(@Param('id') id: string) {
    return this.accountService.toggleActive(id);
  }

  @Post(':id/sync')
  @ApiOperation({ summary: 'Trigger manual sync for an account' })
  @ApiResponse({ status: 200, description: 'Sync triggered' })
  syncNow(@Param('id') id: string) {
    return this.accountService.syncNow(id);
  }

  @Get(':id/sync-logs')
  @ApiOperation({ summary: 'Get sync logs for an account' })
  getSyncLogs(@Param('id') id: string, @Query('limit') limit?: number) {
    return this.accountService.getSyncLogs(id, limit);
  }
}
