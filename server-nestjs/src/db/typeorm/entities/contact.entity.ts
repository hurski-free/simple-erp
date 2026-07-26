import { ContactType } from 'src/contact/contact.types';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Counterparty } from './counterparty.entity';

@Entity('contacts')
export class Contact {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  type: ContactType;

  @Column()
  value: string;

  @ManyToOne(() => Counterparty, (counterparty) => counterparty.contacts)
  @JoinColumn({ name: 'counterparty_id' })
  counterparty: Counterparty;
}
