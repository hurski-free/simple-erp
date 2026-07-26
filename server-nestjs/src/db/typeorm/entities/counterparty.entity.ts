import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Contact } from './contact.entity';
import { Order } from './order.entity';

@Entity('counterparties')
export class Counterparty {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('text', { name: 'short_name' })
  shortName: string;

  @OneToMany(() => Contact, (contact) => contact.counterparty)
  contacts: Contact[];

  @OneToMany(() => Order, (order) => order.counterparty)
  orders: Order[];
}
