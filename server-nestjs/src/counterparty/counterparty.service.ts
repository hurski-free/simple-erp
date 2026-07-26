import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Counterparty } from 'src/db/typeorm/entities/counterparty.entity';
import { Repository } from 'typeorm';
import { CounterpartiesQuery } from './query/counterparties.query';

@Injectable()
export class CounterpartyService {
  constructor(
    @InjectRepository(Counterparty)
    private counterpartyRepository: Repository<Counterparty>,
  ) {}

  getCounterparty(id: number) {
    return this.counterpartyRepository
      .createQueryBuilder('counterparty')
      .leftJoinAndSelect('counterparty.contacts', 'contacts')
      .where('counterparty.id = :id', { id })
      .getOne();
  }

  async getCounterparties(query: CounterpartiesQuery) {
    const { limit, page, search, sort, sortOrder } = query;
    const skip = (page - 1) * limit;

    const queryBuilder = this.counterpartyRepository.createQueryBuilder('counterparty').skip(skip).take(limit);

    if (search) {
      queryBuilder.where('counterparty.name ILIKE :search', {
        search: `%${search}%`,
      });
    }
    if (sort) {
      queryBuilder.orderBy(`counterparty.${sort}`, sortOrder === 'asc' ? 'ASC' : 'DESC');
    }
    const result = await queryBuilder.getManyAndCount();
    return { rows: result[0], total: result[1] };
  }
}
