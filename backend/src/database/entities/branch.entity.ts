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
import { Tenant } from './tenant.entity';
import { FoodAppAccount } from './food-app-account.entity';
import { MenuItem } from './menu-item.entity';
import { Order } from './order.entity';
import { OrderConfig } from './order-config.entity';

export interface PrintConfig {
  printBill: boolean;
  printItems: boolean;
  printLabels: boolean;
  printerName?: string;
}

@Entity('branches')
export class Branch {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id' })
  tenantId: string;

  @ManyToOne(() => Tenant, (tenant) => tenant.branches)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Tenant;

  @Column({ length: 255 })
  name: string;

  @Column({ type: 'text' })
  address: string;

  @Column({ length: 20 })
  phone: string;

  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @Column({ name: 'print_config', type: 'jsonb', nullable: true })
  printConfig: PrintConfig;

  @OneToMany(() => FoodAppAccount, (account) => account.branch)
  foodAppAccounts: FoodAppAccount[];

  @OneToMany(() => MenuItem, (menuItem) => menuItem.branch)
  menuItems: MenuItem[];

  @OneToMany(() => Order, (order) => order.branch)
  orders: Order[];

  @OneToMany(() => OrderConfig, (config) => config.branch)
  orderConfigs: OrderConfig[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
