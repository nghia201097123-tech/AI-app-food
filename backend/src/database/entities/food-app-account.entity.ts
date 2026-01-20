import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Branch } from './branch.entity';
import { MenuMapping } from './menu-mapping.entity';
import { Order } from './order.entity';
import { SyncLog } from './sync-log.entity';

export enum Platform {
  BEFOOD = 'befood',
  SHOPEEFOOD = 'shopeefood',
  GRABFOOD = 'grabfood',
}

@Entity('food_app_accounts')
export class FoodAppAccount {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'branch_id' })
  branchId: string;

  @ManyToOne(() => Branch, (branch) => branch.foodAppAccounts)
  @JoinColumn({ name: 'branch_id' })
  branch: Branch;

  @Column({
    type: 'enum',
    enum: Platform,
  })
  platform: Platform;

  @Column({ length: 255 })
  username: string;

  @Column({ name: 'encrypted_password', type: 'text' })
  encryptedPassword: string;

  @Column({ name: 'access_token', type: 'text', nullable: true })
  accessToken: string;

  @Column({ name: 'refresh_token', type: 'text', nullable: true })
  refreshToken: string;

  @Column({ name: 'token_expires_at', type: 'timestamp', nullable: true })
  tokenExpiresAt: Date;

  @Column({ name: 'store_id', length: 100, nullable: true })
  storeId: string;

  @Column({ name: 'store_name', length: 255, nullable: true })
  storeName: string;

  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @Column({ name: 'last_sync_at', type: 'timestamp', nullable: true })
  lastSyncAt: Date;

  @OneToMany(() => MenuMapping, (mapping) => mapping.foodAppAccount)
  menuMappings: MenuMapping[];

  @OneToMany(() => Order, (order) => order.foodAppAccount)
  orders: Order[];

  @OneToMany(() => SyncLog, (log) => log.foodAppAccount)
  syncLogs: SyncLog[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
