import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { FoodAppAccount } from './food-app-account.entity';

export enum SyncStatus {
  SUCCESS = 'success',
  FAILED = 'failed',
}

@Entity('sync_logs')
@Index(['foodAppAccountId', 'createdAt'])
export class SyncLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'food_app_account_id' })
  foodAppAccountId: string;

  @ManyToOne(() => FoodAppAccount, (account) => account.syncLogs)
  @JoinColumn({ name: 'food_app_account_id' })
  foodAppAccount: FoodAppAccount;

  @Column({ name: 'sync_type', length: 50, default: 'orders' })
  syncType: string;

  @Column({
    type: 'enum',
    enum: SyncStatus,
    default: SyncStatus.SUCCESS,
  })
  status: SyncStatus;

  @Column({ name: 'error_message', type: 'text', nullable: true })
  errorMessage: string;

  @Column({ name: 'orders_fetched', type: 'int', default: 0 })
  ordersFetched: number;

  @Column({ name: 'duration_ms', type: 'int', nullable: true })
  durationMs: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
