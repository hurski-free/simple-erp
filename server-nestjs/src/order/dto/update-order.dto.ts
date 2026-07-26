import { IsNumber, IsString } from 'class-validator';

export class UpdateOrderDto {
  @IsNumber()
  orderId?: string;

  @IsNumber()
  counterpartyId?: number;

  @IsString()
  description?: string;
}
