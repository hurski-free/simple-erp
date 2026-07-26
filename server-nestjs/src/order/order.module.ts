import { Module } from '@nestjs/common';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { OrderItemModule } from './order-item/order-item.module';
import { Order } from 'src/db/typeorm/entities/order.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Order]), OrderItemModule],
  controllers: [OrderController],
  providers: [OrderService],
})
export class OrderModule {}
