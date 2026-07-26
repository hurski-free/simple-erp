import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductsQuery } from './query/products.query';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from 'src/db/typeorm/entities/product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  async getProductOrFail(id: number) {
    const product = await this.productRepository.findOne({ where: { id } });
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return product;
  }

  async getProducts(query: ProductsQuery) {
    const { limit, page, search, sort, sortOrder } = query;
    const skip = (page - 1) * limit;

    const queryBuilder = this.productRepository.createQueryBuilder('product').skip(skip).take(limit);

    if (search) {
      queryBuilder.where('product.name ILIKE :search', {
        search: `%${search}%`,
      });
    }
    if (sort) {
      queryBuilder.orderBy(`product.${sort}`, sortOrder === 'asc' ? 'ASC' : 'DESC');
    }
    const result = await queryBuilder.getManyAndCount();
    return { rows: result[0], total: result[1] };
  }
}
