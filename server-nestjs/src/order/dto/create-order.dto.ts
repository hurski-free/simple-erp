import { IsArray, IsNumber } from 'class-validator';
import { CreateOrderItemDto } from '../order-item/dto/create-order-item.dto';

export class CreateOrderDto {
  @IsNumber()
  counterpartyId: number;

  @IsArray()
  items: CreateOrderItemDto[];
}
