import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from 'src/db/typeorm/entities/order.entity';
import { Repository } from 'typeorm';
import { OrdersQuery } from './query/orders.query';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
  ) {}

  async getOrderOrFail(id: number) {
    const order = await this.orderRepository
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.counterparty', 'counterparty')
      .leftJoinAndSelect('order.items', 'orderItem')
      .leftJoinAndSelect('orderItem.product', 'product')
      .where('order.id = :id', { id })
      .getOne();

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  orderExists(id: number) {
    return this.orderRepository.exists({ where: { id } });
  }

  async getOrders(query: OrdersQuery) {
    const { limit, page, search, sort, sortOrder } = query;
    const skip = (page - 1) * limit;

    const queryBuilder = this.orderRepository
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.counterparty', 'counterparty')
      .leftJoinAndSelect('order.items', 'orderItem')
      .leftJoinAndSelect('orderItem.product', 'product')
      .skip(skip)
      .take(limit);

    if (search) {
      queryBuilder.where('order.orderId ILIKE :search', {
        search: `%${search}%`,
      });
    }
    if (sort) {
      queryBuilder.orderBy(`order.${sort}`, sortOrder === 'asc' ? 'ASC' : 'DESC');
    }
    const result = await queryBuilder.getManyAndCount();

    return { rows: result[0], total: result[1] };
  }

  createOrder(createOrderDto: CreateOrderDto) {
    return this.orderRepository.save(createOrderDto);
  }

  async updateOrder(id: number, updateOrderDto: UpdateOrderDto) {
    const order = await this.orderRepository.findOne({
      where: { id },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return this.orderRepository.update(id, updateOrderDto);
  }
}
