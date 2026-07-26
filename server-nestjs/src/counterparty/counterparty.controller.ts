import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { CounterpartyService } from './counterparty.service';
import { CounterpartiesQuery } from './query/counterparties.query';

@Controller('counterparties')
export class CounterpartyController {
  constructor(private readonly counterpartyService: CounterpartyService) {}

  @Get(':id')
  getCounterparty(@Param('id', ParseIntPipe) id: number) {
    return this.counterpartyService.getCounterparty(id);
  }

  @Get()
  getCounterparties(@Query() query: CounterpartiesQuery) {
    return this.counterpartyService.getCounterparties(query);
  }
}
