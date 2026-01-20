import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { MenuItem } from './menu-item.entity';
import { FoodAppAccount } from './food-app-account.entity';

@Entity('menu_mappings')
export class MenuMapping {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'menu_item_id' })
  menuItemId: string;

  @ManyToOne(() => MenuItem, (menuItem) => menuItem.menuMappings)
  @JoinColumn({ name: 'menu_item_id' })
  menuItem: MenuItem;

  @Column({ name: 'food_app_account_id' })
  foodAppAccountId: string;

  @ManyToOne(() => FoodAppAccount, (account) => account.menuMappings)
  @JoinColumn({ name: 'food_app_account_id' })
  foodAppAccount: FoodAppAccount;

  @Column({ name: 'external_item_id', length: 100 })
  externalItemId: string;

  @Column({ name: 'external_item_name', length: 255 })
  externalItemName: string;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 1 })
  ratio: number;

  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
