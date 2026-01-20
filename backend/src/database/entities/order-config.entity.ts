import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Branch } from './branch.entity';

export interface NotificationSettings {
  soundEnabled: boolean;
  soundFile: string;
  pushEnabled: boolean;
}

@Entity('order_configs')
export class OrderConfig {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'branch_id', unique: true })
  branchId: string;

  @ManyToOne(() => Branch, (branch) => branch.orderConfigs)
  @JoinColumn({ name: 'branch_id' })
  branch: Branch;

  @Column({ name: 'auto_confirm', default: false })
  autoConfirm: boolean;

  @Column({ name: 'auto_confirm_delay', type: 'int', default: 30 })
  autoConfirmDelay: number;

  @Column({ name: 'print_bill', default: true })
  printBill: boolean;

  @Column({ name: 'print_items', default: true })
  printItems: boolean;

  @Column({ name: 'print_labels', default: false })
  printLabels: boolean;

  @Column({ name: 'notification_settings', type: 'jsonb', nullable: true })
  notificationSettings: NotificationSettings;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
