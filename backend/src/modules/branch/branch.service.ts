import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Branch, OrderConfig } from '../../database/entities';
import { CreateBranchDto, UpdateBranchDto, UpdateOrderConfigDto } from './dto';

@Injectable()
export class BranchService {
  constructor(
    @InjectRepository(Branch)
    private branchRepository: Repository<Branch>,
    @InjectRepository(OrderConfig)
    private orderConfigRepository: Repository<OrderConfig>,
  ) {}

  async findAll(tenantId?: string): Promise<Branch[]> {
    const query = this.branchRepository.createQueryBuilder('branch');

    if (tenantId) {
      query.where('branch.tenantId = :tenantId', { tenantId });
    }

    return query.orderBy('branch.createdAt', 'DESC').getMany();
  }

  async findOne(id: string): Promise<Branch> {
    const branch = await this.branchRepository.findOne({
      where: { id },
      relations: ['foodAppAccounts'],
    });

    if (!branch) {
      throw new NotFoundException(`Branch with ID ${id} not found`);
    }

    return branch;
  }

  async create(tenantId: string, dto: CreateBranchDto): Promise<Branch> {
    const branch = this.branchRepository.create({
      ...dto,
      tenantId,
      printConfig: {
        printBill: true,
        printItems: true,
        printLabels: false,
      },
    });

    return this.branchRepository.save(branch);
  }

  async update(id: string, dto: UpdateBranchDto): Promise<Branch> {
    const branch = await this.findOne(id);
    Object.assign(branch, dto);
    return this.branchRepository.save(branch);
  }

  async remove(id: string): Promise<void> {
    const branch = await this.findOne(id);
    await this.branchRepository.remove(branch);
  }

  // Order Config
  async getOrderConfig(branchId: string): Promise<OrderConfig> {
    let config = await this.orderConfigRepository.findOne({
      where: { branchId },
    });

    if (!config) {
      // Create default config
      config = this.orderConfigRepository.create({
        branchId,
        autoConfirm: false,
        autoConfirmDelay: 30,
        printBill: true,
        printItems: true,
        printLabels: false,
        notificationSettings: {
          soundEnabled: true,
          soundFile: 'new_order.mp3',
          pushEnabled: true,
        },
      });
      config = await this.orderConfigRepository.save(config);
    }

    return config;
  }

  async updateOrderConfig(
    branchId: string,
    dto: UpdateOrderConfigDto,
  ): Promise<OrderConfig> {
    let config = await this.orderConfigRepository.findOne({
      where: { branchId },
    });

    if (!config) {
      config = this.orderConfigRepository.create({ branchId });
    }

    Object.assign(config, dto);
    return this.orderConfigRepository.save(config);
  }
}
