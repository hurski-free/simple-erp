import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { CounterpartyService } from './counterparty.service';

@Controller('counterparties')
export class CounterpartyController {
  constructor(private readonly counterpartyService: CounterpartyService) {}

  @Get(':id')
  getCounterparty(@Param('id', ParseIntPipe) id: number) {
    return this.counterpartyService.getCounterparty(id);
  }

  @Get()
  getCounterparties() {
    return this.counterpartyService.getCounterparties();
  }
}
