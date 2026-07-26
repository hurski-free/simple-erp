import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductsQuery } from './query/products.query';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get(':id')
  getProduct(@Param('id', ParseIntPipe) id: number) {
    return this.productService.getProductOrFail(id);
  }

  @Get()
  getProducts(@Query() query: ProductsQuery) {
    return this.productService.getProducts(query);
  }
}
