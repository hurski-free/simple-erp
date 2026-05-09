import { Injectable } from '@nestjs/common';
import { STUB_PRODUCTS } from 'src/stub/products';

@Injectable()
export class ProductService {
  getProduct(id: number) {
    return STUB_PRODUCTS.find((counterparty) => counterparty.id === id);
  }

  getProducts() {
    return STUB_PRODUCTS;
  }
}
