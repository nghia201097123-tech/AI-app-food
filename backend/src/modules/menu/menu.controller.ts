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
import { MenuService } from './menu.service';
import { CreateMenuMappingDto, UpdateMenuMappingDto } from './dto';

@ApiTags('Menu')
@Controller('menu')
export class MenuController {
  constructor(private readonly menuService: MenuService) {}

  // Menu Items
  @Get('items')
  @ApiOperation({ summary: 'Get all menu items' })
  @ApiResponse({ status: 200, description: 'Return all menu items' })
  findAllMenuItems(@Query('branchId') branchId?: string) {
    return this.menuService.findAllMenuItems(branchId);
  }

  @Get('items/:id')
  @ApiOperation({ summary: 'Get a menu item by ID' })
  @ApiResponse({ status: 200, description: 'Return the menu item' })
  @ApiResponse({ status: 404, description: 'Menu item not found' })
  findMenuItemById(@Param('id') id: string) {
    return this.menuService.findMenuItemById(id);
  }

  // Menu Mappings
  @Get('mappings')
  @ApiOperation({ summary: 'Get all menu mappings' })
  @ApiResponse({ status: 200, description: 'Return all mappings' })
  findAllMappings(@Query('foodAppAccountId') foodAppAccountId?: string) {
    return this.menuService.findAllMappings(foodAppAccountId);
  }

  @Get('mappings/:id')
  @ApiOperation({ summary: 'Get a mapping by ID' })
  @ApiResponse({ status: 200, description: 'Return the mapping' })
  @ApiResponse({ status: 404, description: 'Mapping not found' })
  findMappingById(@Param('id') id: string) {
    return this.menuService.findMappingById(id);
  }

  @Post('mappings')
  @ApiOperation({ summary: 'Create a new menu mapping' })
  @ApiResponse({ status: 201, description: 'Mapping created successfully' })
  createMapping(@Body() dto: CreateMenuMappingDto) {
    return this.menuService.createMapping(dto);
  }

  @Put('mappings/:id')
  @ApiOperation({ summary: 'Update a mapping' })
  @ApiResponse({ status: 200, description: 'Mapping updated successfully' })
  @ApiResponse({ status: 404, description: 'Mapping not found' })
  updateMapping(@Param('id') id: string, @Body() dto: UpdateMenuMappingDto) {
    return this.menuService.updateMapping(id, dto);
  }

  @Delete('mappings/:id')
  @ApiOperation({ summary: 'Delete a mapping' })
  @ApiResponse({ status: 200, description: 'Mapping deleted successfully' })
  @ApiResponse({ status: 404, description: 'Mapping not found' })
  removeMapping(@Param('id') id: string) {
    return this.menuService.removeMapping(id);
  }
}
