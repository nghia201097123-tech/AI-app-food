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

export interface IngredientItem {
  ingredientId: string;
  ingredientName: string;
  quantity: number;
  unit: string;
}

@Entity('menu_items')
export class MenuItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'branch_id' })
  branchId: string;

  @ManyToOne(() => Branch, (branch) => branch.menuItems)
  @JoinColumn({ name: 'branch_id' })
  branch: Branch;

  @Column({ length: 255 })
  name: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  price: number;

  @Column({ length: 100, nullable: true })
  category: string;

  @Column({ length: 50, nullable: true })
  sku: string;

  @Column({ type: 'jsonb', nullable: true })
  ingredients: IngredientItem[];

  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @OneToMany(() => MenuMapping, (mapping) => mapping.menuItem)
  menuMappings: MenuMapping[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
