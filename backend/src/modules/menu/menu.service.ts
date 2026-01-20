import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MenuItem, MenuMapping } from '../../database/entities';
import { CreateMenuMappingDto, UpdateMenuMappingDto } from './dto';

@Injectable()
export class MenuService {
  constructor(
    @InjectRepository(MenuItem)
    private menuItemRepository: Repository<MenuItem>,
    @InjectRepository(MenuMapping)
    private menuMappingRepository: Repository<MenuMapping>,
  ) {}

  // Menu Items
  async findAllMenuItems(branchId?: string): Promise<MenuItem[]> {
    const query = this.menuItemRepository.createQueryBuilder('menuItem');

    if (branchId) {
      query.where('menuItem.branchId = :branchId', { branchId });
    }

    return query
      .andWhere('menuItem.isActive = true')
      .orderBy('menuItem.category', 'ASC')
      .addOrderBy('menuItem.name', 'ASC')
      .getMany();
  }

  async findMenuItemById(id: string): Promise<MenuItem> {
    const menuItem = await this.menuItemRepository.findOne({
      where: { id },
    });

    if (!menuItem) {
      throw new NotFoundException(`Menu item with ID ${id} not found`);
    }

    return menuItem;
  }

  // Menu Mappings
  async findAllMappings(foodAppAccountId?: string): Promise<MenuMapping[]> {
    const query = this.menuMappingRepository
      .createQueryBuilder('mapping')
      .leftJoinAndSelect('mapping.menuItem', 'menuItem')
      .leftJoinAndSelect('mapping.foodAppAccount', 'foodAppAccount');

    if (foodAppAccountId) {
      query.where('mapping.foodAppAccountId = :foodAppAccountId', {
        foodAppAccountId,
      });
    }

    return query.orderBy('menuItem.name', 'ASC').getMany();
  }

  async findMappingById(id: string): Promise<MenuMapping> {
    const mapping = await this.menuMappingRepository.findOne({
      where: { id },
      relations: ['menuItem', 'foodAppAccount'],
    });

    if (!mapping) {
      throw new NotFoundException(`Menu mapping with ID ${id} not found`);
    }

    return mapping;
  }

  async createMapping(dto: CreateMenuMappingDto): Promise<MenuMapping> {
    const mapping = this.menuMappingRepository.create(dto);
    return this.menuMappingRepository.save(mapping);
  }

  async updateMapping(
    id: string,
    dto: UpdateMenuMappingDto,
  ): Promise<MenuMapping> {
    const mapping = await this.findMappingById(id);
    Object.assign(mapping, dto);
    return this.menuMappingRepository.save(mapping);
  }

  async removeMapping(id: string): Promise<void> {
    const mapping = await this.findMappingById(id);
    await this.menuMappingRepository.remove(mapping);
  }

  async findMappingByExternalId(
    foodAppAccountId: string,
    externalItemId: string,
  ): Promise<MenuMapping | null> {
    return this.menuMappingRepository.findOne({
      where: {
        foodAppAccountId,
        externalItemId,
        isActive: true,
      },
      relations: ['menuItem'],
    });
  }
}
