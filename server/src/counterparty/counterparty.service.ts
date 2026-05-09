import { Injectable } from '@nestjs/common';
import { STUB_COUNTERPARTIES } from 'src/stub/counterparties';

@Injectable()
export class CounterpartyService {
  getCounterparty(id: number) {
    return STUB_COUNTERPARTIES.find((counterparty) => counterparty.id === id);
  }

  getCounterparties() {
    return STUB_COUNTERPARTIES;
  }
}
