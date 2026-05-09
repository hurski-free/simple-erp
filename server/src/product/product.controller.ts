import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get(':id')
  getCounterparty(@Param('id', ParseIntPipe) id: number) {
    return this.productService.getProduct(id);
  }

  @Get()
  getCounterparties() {
    return this.productService.getProducts();
  }
}
