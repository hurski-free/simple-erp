import { Module } from '@nestjs/common';
import { CounterpartyController } from './counterparty.controller';
import { CounterpartyService } from './counterparty.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Counterparty } from 'src/db/typeorm/entities/counterparty.entity';
import { ContactModule } from 'src/contact/contact.module';

@Module({
  imports: [TypeOrmModule.forFeature([Counterparty]), ContactModule],
  controllers: [CounterpartyController],
  providers: [CounterpartyService],
})
export class CounterpartyModule {}
