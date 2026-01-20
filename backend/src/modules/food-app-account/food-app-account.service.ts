import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FoodAppAccount, SyncLog, SyncStatus } from '../../database/entities';
import { CreateFoodAppAccountDto, UpdateFoodAppAccountDto } from './dto';

@Injectable()
export class FoodAppAccountService {
  constructor(
    @InjectRepository(FoodAppAccount)
    private accountRepository: Repository<FoodAppAccount>,
    @InjectRepository(SyncLog)
    private syncLogRepository: Repository<SyncLog>,
  ) {}

  async findAll(branchId?: string): Promise<FoodAppAccount[]> {
    const query = this.accountRepository
      .createQueryBuilder('account')
      .leftJoinAndSelect('account.branch', 'branch');

    if (branchId) {
      query.where('account.branchId = :branchId', { branchId });
    }

    return query.orderBy('account.createdAt', 'DESC').getMany();
  }

  async findOne(id: string): Promise<FoodAppAccount> {
    const account = await this.accountRepository.findOne({
      where: { id },
      relations: ['branch'],
    });

    if (!account) {
      throw new NotFoundException(`Food app account with ID ${id} not found`);
    }

    return account;
  }

  async create(dto: CreateFoodAppAccountDto): Promise<FoodAppAccount> {
    const account = this.accountRepository.create({
      ...dto,
      encryptedPassword: this.encryptPassword(dto.password),
      isActive: true,
    });

    return this.accountRepository.save(account);
  }

  async update(id: string, dto: UpdateFoodAppAccountDto): Promise<FoodAppAccount> {
    const account = await this.findOne(id);

    if (dto.password) {
      dto['encryptedPassword'] = this.encryptPassword(dto.password);
      delete dto.password;
    }

    Object.assign(account, dto);
    return this.accountRepository.save(account);
  }

  async remove(id: string): Promise<void> {
    const account = await this.findOne(id);
    await this.accountRepository.remove(account);
  }

  async toggleActive(id: string): Promise<FoodAppAccount> {
    const account = await this.findOne(id);
    account.isActive = !account.isActive;
    return this.accountRepository.save(account);
  }

  async syncNow(id: string): Promise<{ success: boolean; message: string }> {
    const account = await this.findOne(id);
    const startTime = Date.now();

    try {
      // TODO: Implement actual API call to food app
      // For now, simulate sync
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Update last sync time
      account.lastSyncAt = new Date();
      await this.accountRepository.save(account);

      // Log sync
      await this.syncLogRepository.save({
        foodAppAccountId: id,
        syncType: 'orders',
        status: SyncStatus.SUCCESS,
        ordersFetched: Math.floor(Math.random() * 10),
        durationMs: Date.now() - startTime,
      });

      return { success: true, message: 'Sync completed successfully' };
    } catch (error) {
      // Log failed sync
      await this.syncLogRepository.save({
        foodAppAccountId: id,
        syncType: 'orders',
        status: SyncStatus.FAILED,
        errorMessage: error.message,
        durationMs: Date.now() - startTime,
      });

      return { success: false, message: error.message };
    }
  }

  async getSyncLogs(accountId: string, limit = 20): Promise<SyncLog[]> {
    return this.syncLogRepository.find({
      where: { foodAppAccountId: accountId },
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }

  private encryptPassword(password: string): string {
    // TODO: Implement proper encryption
    return Buffer.from(password).toString('base64');
  }
}
