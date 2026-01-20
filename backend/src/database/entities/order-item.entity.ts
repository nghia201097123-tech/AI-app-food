import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Order } from './order.entity';
import { MenuMapping } from './menu-mapping.entity';

export interface OrderItemOption {
  name: string;
  value: string;
  price: number;
}

@Entity('order_items')
export class OrderItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'order_id' })
  orderId: string;

  @ManyToOne(() => Order, (order) => order.items)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @Column({ name: 'menu_mapping_id', nullable: true })
  menuMappingId: string;

  @ManyToOne(() => MenuMapping, { nullable: true })
  @JoinColumn({ name: 'menu_mapping_id' })
  menuMapping: MenuMapping;

  @Column({ name: 'external_item_id', length: 100 })
  externalItemId: string;

  @Column({ name: 'item_name', length: 255 })
  itemName: string;

  @Column({ type: 'int' })
  quantity: number;

  @Column({ name: 'unit_price', type: 'decimal', precision: 12, scale: 2 })
  unitPrice: number;

  @Column({ name: 'total_price', type: 'decimal', precision: 12, scale: 2 })
  totalPrice: number;

  @Column({ type: 'jsonb', nullable: true })
  options: OrderItemOption[];

  @Column({ type: 'text', nullable: true })
  note: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
