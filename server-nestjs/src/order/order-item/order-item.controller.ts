import { Body, Controller, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { OrderItemService } from './order-item.service';
import { CreateOrderItemDto } from './dto/create-order-item.dto';
import { UpdateOrderItemDto } from './dto/update-order-item.dto';

@Controller('order-items')
export class OrderItemController {
  constructor(private readonly productService: OrderItemService) {}

  @Post(':orderId')
  createOrderItem(@Param('orderId', ParseIntPipe) orderId: number, @Body() createOrderItemDto: CreateOrderItemDto) {
    return this.productService.createOrderItem(orderId, createOrderItemDto);
  }

  @Put(':id')
  updateOrderItem(@Param('id', ParseIntPipe) id: number, @Body() updateOrderItemDto: UpdateOrderItemDto) {
    return this.productService.updateOrderItem(id, updateOrderItemDto);
  }
}
