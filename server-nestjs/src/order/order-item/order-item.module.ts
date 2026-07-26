import { Module } from '@nestjs/common';
import { OrderItemController } from './order-item.controller';
import { OrderItemService } from './order-item.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderItem } from 'src/db/typeorm/entities/order-item.entity';
import { Order } from 'src/db/typeorm/entities/order.entity';

@Module({
  imports: [TypeOrmModule.forFeature([OrderItem, Order])],
  controllers: [OrderItemController],
  providers: [OrderItemService],
})
export class OrderItemModule {}
